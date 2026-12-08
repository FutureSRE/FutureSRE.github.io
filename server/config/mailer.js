import nodemailer from 'nodemailer';
import { env, smtpConfigured } from './env.js';

let transporter = null;

export function getTransporter() {
  if (!smtpConfigured) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: { user: env.smtp.user, pass: env.smtp.pass },
    });
  }
  return transporter;
}

/** Verifies SMTP at startup so misconfiguration is visible in logs. */
export async function verifyMailer() {
  const t = getTransporter();
  if (!t) {
    console.warn(env.isProd ? '[mail] SMTP not configured – the contact endpoint will return 503 until SMTP_* vars are set.' : '[mail] SMTP not configured – contact messages will be logged to the console (dev mode).');
    return false;
  }
  try {
    await t.verify();
    console.log(`[mail] SMTP ready (${env.smtp.host}:${env.smtp.port})`);
    return true;
  } catch (err) {
    console.error('[mail] SMTP verification failed:', err.message);
    return false;
  }
}
