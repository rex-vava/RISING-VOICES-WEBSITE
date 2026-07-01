const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");

const dataDir = path.join(__dirname, "data");
const statePath = path.join(dataDir, "state.json");
const seedContentPath = path.join(__dirname, "..", "content", "site-content.json");

function now() {
  return new Date().toISOString();
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function readSeedContent() {
  const raw = fs.readFileSync(seedContentPath, "utf8");
  return JSON.parse(raw);
}

function createInitialState() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@risingvoicesrwanda.org";
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMe123!";
  return {
    admins: [
      {
        id: 1,
        email: adminEmail,
        passwordHash: bcrypt.hashSync(adminPassword, 12),
        createdAt: now()
      }
    ],
    siteContent: readSeedContent(),
    siteContentUpdatedAt: now(),
    submissions: [],
    nextSubmissionId: 1
  };
}

function ensureStateFile() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(statePath)) {
    fs.writeFileSync(
      statePath,
      JSON.stringify(createInitialState(), null, 2),
      "utf8"
    );
  }
}

function loadState() {
  ensureStateFile();
  const raw = fs.readFileSync(statePath, "utf8");
  return JSON.parse(raw);
}

function saveState(state) {
  fs.writeFileSync(statePath, JSON.stringify(state, null, 2), "utf8");
}

function initDb() {
  ensureStateFile();
}

function getSiteContent() {
  const state = loadState();
  return clone(state.siteContent);
}

function setSiteContent(contentObject) {
  const state = loadState();
  state.siteContent = clone(contentObject);
  state.siteContentUpdatedAt = now();
  saveState(state);
}

function createSubmission({ formName, sourcePage, fields, integrations }) {
  const state = loadState();
  const id = state.nextSubmissionId || 1;
  state.nextSubmissionId = id + 1;
  state.submissions.unshift({
    id,
    formName,
    sourcePage: sourcePage || null,
    fields: clone(fields || {}),
    integrations: clone(integrations || {}),
    createdAt: now(),
    status: "new"
  });
  saveState(state);
  return id;
}

function listSubmissions(limit = 200) {
  const state = loadState();
  return state.submissions.slice(0, Math.max(0, Number(limit) || 0));
}

function setSubmissionStatus(id, status) {
  const state = loadState();
  const item = state.submissions.find((entry) => entry.id === id);
  if (!item) {
    return;
  }
  item.status = status;
  saveState(state);
}

function findAdminByEmail(email) {
  const state = loadState();
  const admin = state.admins.find((entry) => entry.email === email);
  if (!admin) {
    return null;
  }
  return {
    id: admin.id,
    email: admin.email,
    password_hash: admin.passwordHash
  };
}

module.exports = {
  initDb,
  getSiteContent,
  setSiteContent,
  createSubmission,
  listSubmissions,
  setSubmissionStatus,
  findAdminByEmail
};
