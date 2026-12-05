const nodemailer = require("nodemailer");

// Builds the transporter from .env values. If EMAIL_USER / EMAIL_PASS are
// missing, we skip sending instead of crashing the request — bookings/admin
// actions should still work even if mail isn't configured yet.
const getTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return null;

  return nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

/**
 * sendEmail({ to, subject, html })
 * Never throws — logs and resolves false on failure so callers can
 * `await sendEmail(...)` without try/catch wrapping every call site.
 */
const sendEmail = async ({ to, subject, html }) => {
  try {
    const transporter = getTransporter();
    if (!transporter) {
      console.log(`✉️  Email skipped (EMAIL_USER/EMAIL_PASS not set in .env) — would have sent: "${subject}" to ${to}`);
      return false;
    }

    await transporter.sendMail({
      from: `"${process.env.EMAIL_FROM_NAME || "Shree Shenthoor Digital Studio"}" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });
    console.log(`✅ Email sent: "${subject}" → ${to}`);
    return true;
  } catch (err) {
    console.error("❌ Email send failed:", err.message);
    return false;
  }
};

// Small shared wrapper so every email looks the same brand.
const wrapTemplate = (title, bodyHtml) => `
  <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; border: 1px solid #e6ddc9;">
    <div style="background:#14110F; padding: 22px 28px;">
      <span style="color:#C8A24B; font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">Shree Shenthoor Digital Studio</span>
      <h2 style="color:#FAF6EE; margin: 6px 0 0; font-size: 20px;">${title}</h2>
    </div>
    <div style="padding: 24px 28px; color:#2b2620; font-size: 15px; line-height: 1.6; background:#FAF6EE;">
      ${bodyHtml}
    </div>
    <div style="padding: 14px 28px; background:#14110F; color:#9a9389; font-size: 12px;">
      Shree Shenthoor Digital Studio · Tamil Nadu
    </div>
  </div>
`;

module.exports = { sendEmail, wrapTemplate };
