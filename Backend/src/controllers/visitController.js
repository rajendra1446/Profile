import crypto from "crypto";
import { z } from "zod";
import { Visit } from "../models/Visit.js";
import { sendVisitNotification } from "../services/mailer.js";

const visitSchema = z.object({
  path: z.string().max(200).optional().default("/"),
  referrer: z.string().max(400).optional().default("Direct"),
});

const BOT_PATTERN = /bot|crawler|spider|slurp|pingdom|headless|lighthouse|uptime/i;
const DEDUPE_WINDOW_MS = 30 * 60 * 1000; // 30 minutes per visitor

function parseUserAgent(ua = "") {
  let device = "Desktop";
  if (/ipad|tablet/i.test(ua)) device = "Tablet";
  else if (/mobile|android|iphone|ipod/i.test(ua)) device = "Mobile";

  let browser = "Browser";
  if (/edg\//i.test(ua)) browser = "Edge";
  else if (/chrome\//i.test(ua) && !/chromium/i.test(ua)) browser = "Chrome";
  else if (/firefox\//i.test(ua)) browser = "Firefox";
  else if (/safari\//i.test(ua) && !/chrome\//i.test(ua)) browser = "Safari";

  return { device, browser };
}

export async function trackVisit(req, res, next) {
  try {
    const ua = String(req.headers["user-agent"] || "");
    if (BOT_PATTERN.test(ua)) {
      return res.json({ success: true, skipped: "bot" });
    }

    const parsed = visitSchema.parse(req.body || {});
    const path = parsed.path || "/";
    const referrer = (parsed.referrer || "").trim() || "Direct";
    const { device, browser } = parseUserAgent(ua);

    const ip =
      String(req.headers["x-forwarded-for"] || "")
        .split(",")[0]
        .trim() ||
      req.ip ||
      "local";

    const visitorHash = crypto
      .createHash("sha256")
      .update(`${ip}:${ua}`)
      .digest("hex")
      .slice(0, 20);

    // Avoid sending duplicate emails for the same visitor inside 30 minutes
    const recent = await Visit.findOne({
      visitorHash,
      createdAt: { $gte: new Date(Date.now() - DEDUPE_WINDOW_MS) },
    }).lean();

    if (recent) {
      return res.json({ success: true, deduplicated: true });
    }

    const origin = String(req.headers.origin || "");
    const isLocalhost = /localhost|127\.0\.0\.1/i.test(origin);
    const shouldNotify = !isLocalhost || process.env.NOTIFY_LOCALHOST === "true";

    let emailSent = false;
    if (shouldNotify) {
      emailSent = await sendVisitNotification({ path, referrer, device, browser });
    }

    await Visit.create({
      path,
      referrer,
      device,
      browser,
      visitorHash,
      emailSent,
    });

    return res.status(201).json({
      success: true,
      emailSent,
    });
  } catch (err) {
    return next(err);
  }
}

export async function listVisits(req, res, next) {
  try {
    const limit = Math.min(Number(req.query.limit) || 50, 200);
    const [visits, total] = await Promise.all([
      Visit.find().sort({ createdAt: -1 }).limit(limit).select("-visitorHash").lean(),
      Visit.countDocuments(),
    ]);

    return res.json({
      success: true,
      total,
      count: visits.length,
      data: visits,
    });
  } catch (err) {
    return next(err);
  }
}

