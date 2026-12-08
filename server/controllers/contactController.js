import { env } from '../config/env.js';
import { getTransporter } from '../config/mailer.js';

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export async function sendContact(req, res, next) {
  const { name, email, subject, message } = req.contact;
  const transporter = getTransporter();

  // No SMTP configured
  if (!transporter) {
    if (env.isProd) {
      return res.status(503).json({
        success: false,
        message: 'The contact service is temporarily unavailable. Please reach out by email instead.',
      });
    }
    console.log('\n──────── 📬 New contact message (dev – SMTP not configured) ────────');
    console.log({ name, email, subject, message, at: new Date().toISOString() });
    console.log('──────────────────────────────────────────────────────────────────\n');
    return res.status(200).json({
      success: true,
      message: "Thanks! Your message has been received (dev mode – logged on the server).",
    });
  }

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${env.mail.from}>`,
      to: env.mail.to,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text: `New message from your portfolio\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      html: `
        <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:auto;background:#080B12;color:#F5F7FA;padding:24px;border-radius:12px;border:1px solid #1E2A3D">
          <p style="font-family:monospace;color:#00E5FF;margin:0 0 16px">$ new-message --from portfolio</p>
          <p style="margin:4px 0"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin:4px 0"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin:4px 0"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="border:none;border-top:1px solid #1E2A3D;margin:16px 0"/>
          <p style="white-space:pre-wrap;line-height:1.6;color:#cbd5e1">${escapeHtml(message)}</p>
        </div>`,
    });
    return res.status(200).json({ success: true, message: "Thanks! Your message has been sent — I'll get back to you soon." });
  } catch (err) {
    console.error('[mail] send failed:', err.message);
    err.status = 502;
    err.message = 'Message could not be delivered right now. Please try again later or email me directly.';
    // Pass a user-safe error through the error handler
    return res.status(502).json({ success: false, message: err.message });
  }
}
