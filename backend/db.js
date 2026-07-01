const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const Database = require("better-sqlite3");

const dataDir = path.join(__dirname, "data");
const dbPath = path.join(dataDir, "app.db");
const seedContentPath = path.join(__dirname, "..", "content", "site-content.json");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(dbPath);
db.pragma("journal_mode = WAL");

function migrate() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS site_content (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      content_json TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      form_name TEXT NOT NULL,
      source_page TEXT,
      payload_json TEXT NOT NULL,
      integrations_json TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      status TEXT NOT NULL DEFAULT 'new'
    );
  `);
}

function seedContent() {
  const row = db.prepare("SELECT id FROM site_content WHERE id = 1").get();
  if (row) {
    return;
  }

  const contentRaw = fs.readFileSync(seedContentPath, "utf8");
  db.prepare(
    "INSERT INTO site_content (id, content_json, updated_at) VALUES (1, ?, datetime('now'))"
  ).run(contentRaw);
}

function seedAdmin() {
  const email = process.env.ADMIN_EMAIL || "admin@risingvoicesrwanda.org";
  const password = process.env.ADMIN_PASSWORD || "ChangeMe123!";
  const existing = db.prepare("SELECT id FROM admins WHERE email = ?").get(email);

  if (existing) {
    return;
  }

  const hash = bcrypt.hashSync(password, 12);
  db.prepare("INSERT INTO admins (email, password_hash) VALUES (?, ?)").run(
    email,
    hash
  );
}

function initDb() {
  migrate();
  seedContent();
  seedAdmin();
}

function getSiteContent() {
  const row = db.prepare("SELECT content_json FROM site_content WHERE id = 1").get();
  if (!row) {
    return null;
  }
  return JSON.parse(row.content_json);
}

function setSiteContent(contentObject) {
  const payload = JSON.stringify(contentObject);
  db.prepare(
    "UPDATE site_content SET content_json = ?, updated_at = datetime('now') WHERE id = 1"
  ).run(payload);
}

function createSubmission({ formName, sourcePage, fields, integrations }) {
  const result = db
    .prepare(
      "INSERT INTO submissions (form_name, source_page, payload_json, integrations_json) VALUES (?, ?, ?, ?)"
    )
    .run(
      formName,
      sourcePage || null,
      JSON.stringify(fields || {}),
      JSON.stringify(integrations || {})
    );
  return result.lastInsertRowid;
}

function listSubmissions(limit = 200) {
  const rows = db
    .prepare(
      "SELECT id, form_name, source_page, payload_json, integrations_json, created_at, status FROM submissions ORDER BY id DESC LIMIT ?"
    )
    .all(limit);

  return rows.map((row) => ({
    id: row.id,
    formName: row.form_name,
    sourcePage: row.source_page,
    fields: JSON.parse(row.payload_json),
    integrations: row.integrations_json ? JSON.parse(row.integrations_json) : {},
    createdAt: row.created_at,
    status: row.status
  }));
}

function setSubmissionStatus(id, status) {
  db.prepare("UPDATE submissions SET status = ? WHERE id = ?").run(status, id);
}

function findAdminByEmail(email) {
  return db
    .prepare("SELECT id, email, password_hash FROM admins WHERE email = ?")
    .get(email);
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
