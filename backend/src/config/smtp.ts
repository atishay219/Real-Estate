import nodemailer from "nodemailer";
import { getEnvConfig, isSmtpConfigured } from "../config/env";

let cachedTransporter: nodemailer.Transporter | null = null;

export function getTransporter(): nodemailer.Transporter {
  const config = getEnvConfig();
  if (!isSmtpConfigured(config)) {
    throw new Error("SMTP configuration is incomplete.");
  }

  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: config.smtpHost,
      port: config.smtpPort,
      secure: config.smtpSecure,
      auth: {
        user: config.smtpUser,
        pass: config.smtpPass,
      },
    });
  }

  return cachedTransporter;
}

export async function verifySmtpConnection(): Promise<{
  configured: boolean;
  verified: boolean;
}> {
  const config = getEnvConfig();
  if (!isSmtpConfigured(config)) {
    return { configured: false, verified: false };
  }

  try {
    const transporter = getTransporter();
    await transporter.verify();
    return { configured: true, verified: true };
  } catch (err) {
    console.error("SMTP verify failed:", err);
    return { configured: true, verified: false };
  }
}
