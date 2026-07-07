require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { loginAdmin, requireAuth } = require("./auth");
const {
  initDb,
  getSiteContent,
  setSiteContent,
  createSubmission,
  listSubmissions,
  setSubmissionStatus
} = require("./db");
const { runSubmissionIntegrations } = require("./integrations");

const app = express();
const api = express.Router();

initDb();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || true
  })
);
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: false }));

api.get("/health", (_req, res) => {
  res.json({ ok: true, service: "rising-voices-api" });
});

api.post("/auth/login", (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  const session = loginAdmin(email, password);
  if (!session) {
    return res.status(401).json({ error: "Invalid credentials." });
  }
  return res.json(session);
});

api.get("/content", (_req, res) => {
  const content = getSiteContent();
  return res.json({ content });
});

api.put("/content", requireAuth, (req, res) => {
  const { content } = req.body || {};
  if (!content || typeof content !== "object") {
    return res.status(400).json({ error: "A valid content object is required." });
  }
  setSiteContent(content);
  return res.json({ ok: true });
});

api.post("/forms/submit", async (req, res) => {
  const formName = String(req.body.formName || "").trim();
  const sourcePage = String(req.body.sourcePage || "").trim();
  const fields = req.body.fields || {};

  if (!formName) {
    return res.status(400).json({ error: "formName is required." });
  }
  if (!fields || typeof fields !== "object" || Array.isArray(fields)) {
    return res.status(400).json({ error: "fields must be an object." });
  }

  const siteContent = getSiteContent();
  const submission = { formName, sourcePage, fields };
  const integrations = await runSubmissionIntegrations({ submission, siteContent });

  const submissionId = createSubmission({
    formName,
    sourcePage,
    fields,
    integrations
  });

  return res.status(201).json({
    ok: true,
    submissionId,
    integrations
  });
});

api.get("/submissions", requireAuth, (req, res) => {
  const limit = Number(req.query.limit || 200);
  const submissions = listSubmissions(limit);
  return res.json({ submissions });
});

api.patch("/submissions/:id/status", requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const status = String(req.body.status || "").trim().toLowerCase();
  const allowed = ["new", "in_progress", "resolved", "spam"];

  if (!Number.isFinite(id)) {
    return res.status(400).json({ error: "Invalid submission ID." });
  }
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: "Invalid status value." });
  }

  setSubmissionStatus(id, status);
  return res.json({ ok: true });
});

app.use("/api", api);
app.use(api);

module.exports = app;
