require("dotenv").config();

const path = require("path");
const express = require("express");
const app = require("./app");

const rootDir = path.join(__dirname, "..");
const PORT = Number(process.env.PORT || 8787);

app.use(express.static(rootDir));

app.get("/admin", (_req, res) => {
  res.sendFile(path.join(rootDir, "admin.html"));
});

app.get("/{*path}", (_req, res) => {
  res.sendFile(path.join(rootDir, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Rising Voices server running on http://localhost:${PORT}`);
});
