import crypto from "crypto";
import { z } from "zod";
import { Message } from "../models/Message.js";
import { sendContactNotification } from "../services/mailer.js";

const createMessageSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please provide a valid email address.").max(150),
  subject: z.string().trim().max(160).optional().default("Portfolio Inquiry"),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters long.")
    .max(3000),
});

const updateStatusSchema = z.object({
  status: z.enum(["unread", "read", "replied"]),
});

export async function createMessage(req, res, next) {
  try {
    const parsed = createMessageSchema.parse(req.body);
    const rawIp = req.ip || "local";
    const ipHash = crypto.createHash("sha256").update(rawIp).digest("hex").slice(0, 16);

    const saved = await Message.create({
      ...parsed,
      subject: parsed.subject || "Portfolio Inquiry",
      ipHash,
    });

    // Fire-and-forget email alert so the form response stays fast
    void sendContactNotification({
      name: saved.name,
      email: saved.email,
      subject: saved.subject,
      message: saved.message,
    });

    return res.status(201).json({
      success: true,
      message: "Thank you for reaching out! Your message has been saved.",
      data: {
        id: saved._id,
        name: saved.name,
        email: saved.email,
        subject: saved.subject,
        createdAt: saved.createdAt,
      },
    });
  } catch (err) {
    return next(err);
  }
}

export async function listMessages(req, res, next) {
  try {
    const filter = {};
    if (req.query.status && ["unread", "read", "replied"].includes(String(req.query.status))) {
      filter.status = String(req.query.status);
    }

    const messages = await Message.find(filter).sort({ createdAt: -1 }).lean();
    return res.json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (err) {
    return next(err);
  }
}

export async function updateMessageStatus(req, res, next) {
  try {
    const { status } = updateStatusSchema.parse(req.body);
    const updated = await Message.findByIdAndUpdate(
      req.params.id,
      { $set: { status } },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Message not found." });
    }

    return res.json({
      success: true,
      message: `Message marked as ${status}.`,
      data: updated,
    });
  } catch (err) {
    return next(err);
  }
}

export async function deleteMessage(req, res, next) {
  try {
    const deleted = await Message.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Message not found." });
    }
    return res.json({
      success: true,
      message: "Message deleted successfully.",
      data: { id: deleted._id },
    });
  } catch (err) {
    return next(err);
  }
}

