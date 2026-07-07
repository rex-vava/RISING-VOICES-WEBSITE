const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { findAdminByEmail } = require("./db");

const JWT_SECRET = process.env.JWT_SECRET || "replace-this-secret-in-production";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "12h";

function createToken(admin) {
  return jwt.sign(
    {
      sub: String(admin.id),
      email: admin.email,
      role: "admin"
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
}

function loginAdmin(email, password) {
  const admin = findAdminByEmail(email);
  if (!admin) {
    return null;
  }
  const isMatch = bcrypt.compareSync(password, admin.password_hash);
  if (!isMatch) {
    return null;
  }

  return {
    token: createToken(admin),
    admin: {
      id: admin.id,
      email: admin.email
    }
  };
}

function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: "Missing Bearer token." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.auth = decoded;
    return next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token." });
  }
}

module.exports = {
  loginAdmin,
  requireAuth
};
