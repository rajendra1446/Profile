import bcrypt from "bcryptjs";
import { z } from "zod";
import { Admin } from "../models/Admin.js";
import { signAdminToken } from "../middleware/auth.js";

const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export async function loginAdmin(req, res, next) {
  try {
    const { email, password } = loginSchema.parse(req.body);
    const admin = await Admin.findOne({ email: email.toLowerCase() }).select("+passwordHash");

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const matches = await bcrypt.compare(password, admin.passwordHash);
    if (!matches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = signAdminToken(admin);
    return res.json({
      success: true,
      message: "Signed in successfully.",
      data: {
        token,
        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
          role: admin.role,
          lastLoginAt: admin.lastLoginAt,
        },
      },
    });
  } catch (err) {
    return next(err);
  }
}

export async function getCurrentAdmin(req, res) {
  return res.json({
    success: true,
    data: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
      lastLoginAt: req.admin.lastLoginAt,
    },
  });
}

