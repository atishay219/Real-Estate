import { getEnvConfig, isSmtpConfigured } from "../config/env";
import type { BookingInput } from "../schemas/booking.schema";
import { sendBookingEmails } from "./email.service";

export interface BookingProcessResult {
  status: number;
  success: boolean;
  message: string;
  partial?: boolean;
}

function isValidFutureOrTodayDate(dateStr: string): boolean {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return parsed >= today;
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export async function processBookingRequest(
  payload: BookingInput
): Promise<BookingProcessResult> {
  if (payload.website && payload.website.trim().length > 0) {
    return {
      status: 200,
      success: true,
      message: "Your viewing request has been received.",
    };
  }

  if (!isValidPhone(payload.phone)) {
    return {
      status: 400,
      success: false,
      message: "Please provide a valid phone number.",
    };
  }

  if (!isValidFutureOrTodayDate(payload.preferredDate)) {
    return {
      status: 400,
      success: false,
      message: "Preferred viewing date must be today or a future date.",
    };
  }

  const env = getEnvConfig();
  if (!isSmtpConfigured(env)) {
    return {
      status: 503,
      success: false,
      message: "Email service is not configured on the server yet.",
    };
  }

  try {
    const emailResult = await sendBookingEmails(payload);
    if (!emailResult.visitorSent) {
      return {
        status: 200,
        success: true,
        partial: true,
        message:
          "Your viewing request has been received by our sales team, though we could not send the confirmation copy to your email.",
      };
    }

    return {
      status: 200,
      success: true,
      message: "Your viewing request has been received.",
    };
  } catch (err) {
    console.error("Booking email dispatch failed:", err);
    return {
      status: 502,
      success: false,
      message: "Unable to process your request. Please try again.",
    };
  }
}
