const nodemailer = require("nodemailer");
const { google } = require("googleapis");

function toSafeString(value) {
  if (value === undefined || value === null) {
    return "";
  }
  return String(value);
}

async function sendEmailNotification({ submission, siteContent }) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return { enabled: false, sent: false, reason: "SMTP config missing" };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  const to =
    process.env.FORM_NOTIFICATION_EMAIL ||
    (siteContent && siteContent.contact && siteContent.contact.email) ||
    process.env.SMTP_USER;

  const fields = submission.fields || {};
  const fieldLines = Object.keys(fields)
    .map((key) => `${key}: ${toSafeString(fields[key])}`)
    .join("\n");

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to,
    subject: `[Rising Voices] ${submission.formName} submission`,
    text: `New form submission\n\nForm: ${submission.formName}\nPage: ${
      submission.sourcePage || "n/a"
    }\nDate: ${new Date().toISOString()}\n\nFields\n${fieldLines}`
  });

  return { enabled: true, sent: true };
}

async function forwardToCrmWebhook({ submission }) {
  if (!process.env.CRM_WEBHOOK_URL) {
    return { enabled: false, sent: false, reason: "CRM_WEBHOOK_URL missing" };
  }

  const headers = {
    "Content-Type": "application/json"
  };
  if (process.env.CRM_WEBHOOK_AUTH_HEADER) {
    headers.Authorization = process.env.CRM_WEBHOOK_AUTH_HEADER;
  }

  const response = await fetch(process.env.CRM_WEBHOOK_URL, {
    method: "POST",
    headers,
    body: JSON.stringify({
      source: "rising-voices-website",
      submittedAt: new Date().toISOString(),
      formName: submission.formName,
      sourcePage: submission.sourcePage || null,
      fields: submission.fields || {}
    })
  });

  if (!response.ok) {
    throw new Error(`CRM webhook failed with ${response.status}`);
  }

  return { enabled: true, sent: true };
}

async function appendToGoogleSheets({ submission }) {
  const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
  const privateKeyRaw = process.env.GOOGLE_SHEETS_PRIVATE_KEY;
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;

  if (!clientEmail || !privateKeyRaw || !spreadsheetId) {
    return {
      enabled: false,
      sent: false,
      reason: "Google Sheets credentials missing"
    };
  }

  const privateKey = privateKeyRaw.replace(/\\n/g, "\n");
  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"]
  });

  const sheets = google.sheets({ version: "v4", auth });
  const sheetName = process.env.GOOGLE_SHEETS_WORKSHEET || "Submissions";
  const serializedFields = JSON.stringify(submission.fields || {});

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `${sheetName}!A:D`,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [
        [
          new Date().toISOString(),
          submission.formName,
          submission.sourcePage || "",
          serializedFields
        ]
      ]
    }
  });

  return { enabled: true, sent: true };
}

async function runSubmissionIntegrations(context) {
  const results = {};

  try {
    results.email = await sendEmailNotification(context);
  } catch (error) {
    results.email = { enabled: true, sent: false, error: error.message };
  }

  try {
    results.crm = await forwardToCrmWebhook(context);
  } catch (error) {
    results.crm = { enabled: true, sent: false, error: error.message };
  }

  try {
    results.googleSheets = await appendToGoogleSheets(context);
  } catch (error) {
    results.googleSheets = { enabled: true, sent: false, error: error.message };
  }

  return results;
}

module.exports = {
  runSubmissionIntegrations
};
