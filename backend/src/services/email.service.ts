import { getEnvConfig } from "../config/env";
import { getTransporter } from "../config/smtp";
import type { BookingInput } from "../schemas/booking.schema";

function stripHeaderInjection(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface DualEmailResult {
  developerSent: boolean;
  visitorSent: boolean;
}

export async function sendBookingEmails(
  payload: BookingInput
): Promise<DualEmailResult> {
  const config = getEnvConfig();
  const transporter = getTransporter();

  const safeName = stripHeaderInjection(payload.fullName);
  const safeEmail = stripHeaderInjection(payload.email);
  const safePhone = stripHeaderInjection(payload.phone);
  const safeDate = stripHeaderInjection(payload.preferredDate);
  const safeApartment = stripHeaderInjection(
    payload.apartmentLabel || payload.apartmentId || "General Inquiry"
  );
  const safeFloor = stripHeaderInjection(
    payload.floorLabel || payload.floorId || "Not Specified"
  );
  const timestamp = new Date().toISOString();

  const htmlName = escapeHtml(safeName);
  const htmlEmail = escapeHtml(safeEmail);
  const htmlPhone = escapeHtml(safePhone);
  const htmlDate = escapeHtml(safeDate);
  const htmlApartment = escapeHtml(safeApartment);
  const htmlFloor = escapeHtml(safeFloor);
  const htmlMessage = escapeHtml(payload.message.trim()).replace(/\n/g, "<br/>");

  await transporter.sendMail({
    from: `"Aurelle Residences Showcase" <${config.smtpUser}>`,
    to: config.salesEmail,
    replyTo: safeEmail,
    subject: `New Viewing Inquiry: ${safeApartment} — ${safeName}`,
    text: [
      "Aurelle Residences — New Property Viewing Inquiry",
      "",
      `Full Name: ${safeName}`,
      `Email: ${safeEmail}`,
      `Phone: ${safePhone}`,
      `Preferred Viewing Date: ${safeDate}`,
      `Selected Floor: ${safeFloor}`,
      `Selected Residence: ${safeApartment}`,
      `Submitted At (UTC): ${timestamp}`,
      "",
      "Message:",
      payload.message.trim(),
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; color: #1a1d21; max-width: 600px; margin: 0 auto; border: 1px solid #e5dfd3; padding: 28px; background: #faf8f4;">
        <p style="font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #9c7e47; margin: 0 0 8px;">Aurelle Residences · Private Sales</p>
        <h2 style="font-weight: 500; margin: 0 0 20px; color: #121417;">New Property Viewing Inquiry</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #666;">Customer Name</td><td style="padding: 8px 0; font-weight: 600;">${htmlName}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Email</td><td style="padding: 8px 0;">${htmlEmail}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Phone</td><td style="padding: 8px 0;">${htmlPhone}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Preferred Date</td><td style="padding: 8px 0;">${htmlDate}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Selected Floor</td><td style="padding: 8px 0;">${htmlFloor}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Selected Residence</td><td style="padding: 8px 0; font-weight: 600; color: #9c7e47;">${htmlApartment}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Submitted (UTC)</td><td style="padding: 8px 0;">${timestamp}</td></tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #ffffff; border-left: 3px solid #c8a96a;">
          <p style="margin: 0 0 6px; font-size: 12px; text-transform: uppercase; color: #666;">Visitor Message</p>
          <p style="margin: 0; line-height: 1.6;">${htmlMessage}</p>
        </div>
      </div>
    `,
  });

  let visitorSent = false;
  try {
    await transporter.sendMail({
      from: `"Aurelle Residences Concierge" <${config.smtpUser}>`,
      to: safeEmail,
      subject: "We Have Received Your Viewing Inquiry — Aurelle Residences",
      text: [
        `Dear ${safeName},`,
        "",
        "Thank you for your interest in Aurelle Residences.",
        "We have received your property viewing inquiry with the details below:",
        "",
        `Selected Residence: ${safeApartment}`,
        `Selected Floor: ${safeFloor}`,
        `Requested Viewing Date: ${safeDate}`,
        "",
        "Our private sales advisory team will review your request and contact you shortly to arrange and confirm your appointment.",
        "",
        "Warm regards,",
        "Aurelle Residences Concierge",
        `Email: ${config.salesEmail}`,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; color: #1a1d21; max-width: 600px; margin: 0 auto; border: 1px solid #e5dfd3; padding: 32px; background: #121417; color: #f5f2eb;">
          <p style="font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #c8a96a; margin: 0 0 8px;">Aurelle Residences</p>
          <h2 style="font-weight: 400; margin: 0 0 18px; color: #f5f2eb;">Thank You for Your Inquiry</h2>
          <p style="font-size: 14px; line-height: 1.6; color: #d8d1c5;">Dear ${htmlName},</p>
          <p style="font-size: 14px; line-height: 1.6; color: #d8d1c5;">
            We have received your request for a private viewing at Aurelle Residences. Our senior advisory team will reach out shortly to coordinate availability and confirm your appointment.
          </p>
          <div style="margin: 22px 0; padding: 18px; border: 1px solid rgba(200,169,106,0.35); background: #1b1e23;">
            <p style="margin: 0 0 8px; font-size: 13px;"><strong style="color: #c8a96a;">Residence:</strong> ${htmlApartment}</p>
            <p style="margin: 0 0 8px; font-size: 13px;"><strong style="color: #c8a96a;">Floor:</strong> ${htmlFloor}</p>
            <p style="margin: 0; font-size: 13px;"><strong style="color: #c8a96a;">Requested Date:</strong> ${htmlDate}</p>
          </div>
          <p style="font-size: 12px; color: #8c9096; margin-top: 24px;">
            For immediate assistance, reply to this email or contact ${escapeHtml(config.salesEmail)}.
          </p>
        </div>
      `,
    });
    visitorSent = true;
  } catch (err) {
    console.error("Visitor confirmation email failed:", err);
  }

  return { developerSent: true, visitorSent };
}
