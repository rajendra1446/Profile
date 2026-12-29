import nodemailer from "nodemailer";

let cachedTransporter = null;

function isConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

function getTransporter() {
  if (!isConfigured()) return null;
  if (cachedTransporter) return cachedTransporter;

  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT) || 465;
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : port === 465;

  cachedTransporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  return cachedTransporter;
}

function getRecipient() {
  return (
    process.env.NOTIFY_EMAIL ||
    process.env.SMTP_USER ||
    "rajendrasaidpur8052@gmail.com"
  );
}

function formatIST(date = new Date()) {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "medium",
      timeZone: "Asia/Kolkata",
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function sendVisitNotification({ path, referrer, device, browser }) {
  const transporter = getTransporter();
  if (!transporter) {
    console.info("[backend] Visit logged (SMTP_USER/SMTP_PASS not set — email skipped).");
    return false;
  }

  const to = getRecipient();
  const time = formatIST();

  try {
    await transporter.sendMail({
      from: `"Portfolio Alerts" <${process.env.SMTP_USER}>`,
      to,
      subject: `New visit on your portfolio (${device} · ${browser})`,
      text: [
        "Someone just visited your portfolio.",
        "",
        `Time (IST): ${time}`,
        `Page: ${path}`,
        `Referrer: ${referrer}`,
        `Device: ${device}`,
        `Browser: ${browser}`,
      ].join("\n"),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; background: #0f1217; color: #f3f4f6; border-radius: 12px; border: 1px solid #262b35;">
          <h2 style="margin: 0 0 12px; color: #d4a359; font-size: 18px;">New Portfolio Visit</h2>
          <p style="margin: 0 0 18px; color: #a1a8b3; font-size: 14px;">Someone just opened your developer portfolio.</p>
          <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
            <tr><td style="padding: 6px 0; color: #7b8391;">Time (IST)</td><td style="padding: 6px 0; color: #f3f4f6;">${escapeHtml(time)}</td></tr>
            <tr><td style="padding: 6px 0; color: #7b8391;">Page</td><td style="padding: 6px 0; color: #f3f4f6;">${escapeHtml(path)}</td></tr>
            <tr><td style="padding: 6px 0; color: #7b8391;">Referrer</td><td style="padding: 6px 0; color: #f3f4f6;">${escapeHtml(referrer)}</td></tr>
            <tr><td style="padding: 6px 0; color: #7b8391;">Device</td><td style="padding: 6px 0; color: #f3f4f6;">${escapeHtml(device)}</td></tr>
            <tr><td style="padding: 6px 0; color: #7b8391;">Browser</td><td style="padding: 6px 0; color: #f3f4f6;">${escapeHtml(browser)}</td></tr>
          </table>
        </div>
      `,
    });
    return true;
  } catch (err) {
    console.error("[backend] Failed to send visit email:", err.message);
    return false;
  }
}

export async function sendContactNotification({ name, email, subject, message }) {
  const transporter = getTransporter();
  if (!transporter) return false;

  const to = getRecipient();
  const time = formatIST();

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to,
      replyTo: email,
      subject: `Portfolio Inquiry: ${subject}`,
      text: [
        `New message from ${name} (${email})`,
        `Time (IST): ${time}`,
        `Subject: ${subject}`,
        "",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; background: #0f1217; color: #f3f4f6; border-radius: 12px; border: 1px solid #262b35;">
          <h2 style="margin: 0 0 8px; color: #d4a359; font-size: 18px;">New Portfolio Message</h2>
          <p style="margin: 0 0 16px; color: #a1a8b3; font-size: 13px;">${escapeHtml(time)} IST</p>
          <p style="margin: 0 0 6px; font-size: 14px;"><strong>From:</strong> ${escapeHtml(name)} (&lt;${escapeHtml(email)}&gt;)</p>
          <p style="margin: 0 0 14px; font-size: 14px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <div style="padding: 14px; background: #161a21; border-radius: 8px; color: #e5e7eb; font-size: 14px; white-space: pre-wrap;">${escapeHtml(message)}</div>
        </div>
      `,
    });
    return true;
  } catch (err) {
    console.error("[backend] Failed to send contact email:", err.message);
    return false;
  }
}

