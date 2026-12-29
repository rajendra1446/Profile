import jwt from "jsonwebtoken";
import { Admin } from "../models/Admin.js";

const JWT_SECRET = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("JWT_SECRET must be configured with at least 16 characters.");
  }
  return secret;
};

export function signAdminToken(admin) {
  return jwt.sign(
    {
      sub: admin._id.toString(),
      email: admin.email,
      role: admin.role,
    },
    JWT_SECRET(),
    { expiresIn: "24h" }
  );
}

export async function requireAdmin(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : null;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Provide a valid Bearer token.",
      });
    }

    const payload = jwt.verify(token, JWT_SECRET());
    const admin = await Admin.findById(payload.sub).select("-passwordHash");

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Session invalid or admin account no longer exists.",
      });
    }

    req.admin = admin;
    return next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: err.name === "TokenExpiredError" ? "Token expired. Please log in again." : "Invalid authentication token.",
    });
  }
}

