import { verifySmtpConnection } from "../config/smtp";
import type { BookingInput } from "../schemas/booking.schema";
import { processBookingRequest } from "../services/booking.service";
import { checkRateLimit } from "../middleware/rateLimit";
import { errorResponse, successResponse } from "../utils/response";

export async function handleCreateBooking(
  body: BookingInput,
  clientIp: string,
  set: { status?: number | string; headers: Record<string, string | number> }
) {
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    set.status = 429;
    set.headers["Retry-After"] = String(rate.retryAfterSeconds);
    return errorResponse("Too many requests. Please wait before trying again.");
  }

  const result = await processBookingRequest(body);
  set.status = result.status;
  return result.success
    ? successResponse(result.message, result.partial)
    : errorResponse(result.message);
}

export async function handleBookingHealth(set: { status?: number | string }) {
  const status = await verifySmtpConnection();
  if (!status.configured) {
    set.status = 503;
    return {
      success: false,
      configured: false,
      verified: false,
      message: "SMTP credentials are not configured.",
    };
  }

  if (!status.verified) {
    set.status = 503;
    return {
      success: false,
      configured: true,
      verified: false,
      message: "SMTP connection verification failed.",
    };
  }

  set.status = 200;
  return {
    success: true,
    configured: true,
    verified: true,
    message: "Booking email service is ready.",
  };
}
