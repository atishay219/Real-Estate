export interface EnvConfig {
  port: number;
  frontendUrl: string;
  smtpHost: string;
  smtpPort: number;
  smtpSecure: boolean;
  smtpUser: string;
  smtpPass: string;
  smtpFrom: string;
  salesEmail: string;
}

export function getEnvConfig(): EnvConfig {
  const port = Number(process.env.PORT ?? 3001);
  const smtpPort = Number(process.env.SMTP_PORT ?? 465);
  const smtpSecure = (process.env.SMTP_SECURE ?? "true").toLowerCase() === "true";
  const smtpUser = process.env.SMTP_USER ?? "";

  return {
    port: Number.isFinite(port) ? port : 3001,
    frontendUrl: process.env.FRONTEND_URL ?? "http://localhost:3000",
    smtpHost: process.env.SMTP_HOST ?? "smtp.gmail.com",
    smtpPort: Number.isFinite(smtpPort) ? smtpPort : 465,
    smtpSecure,
    smtpUser,
    smtpPass: process.env.SMTP_PASS ?? "",
    smtpFrom: process.env.SMTP_FROM ?? smtpUser,
    salesEmail: process.env.SALES_EMAIL ?? smtpUser,
  };
}

export function isSmtpConfigured(config: EnvConfig): boolean {
  return Boolean(
    config.smtpHost &&
      config.smtpUser &&
      config.smtpPass &&
      config.salesEmail
  );
}
