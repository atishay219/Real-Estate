import type { BookingRequest } from "@/types/booking";

export type BookingFieldErrors = Partial<Record<keyof BookingRequest, string>>;

export function validateBookingForm(values: BookingRequest): BookingFieldErrors {
  const errors: BookingFieldErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const digits = values.phone.replace(/[^\d]/g, "");
  if (digits.length < 7 || digits.length > 15) {
    errors.phone = "Please enter a valid phone number (7–15 digits).";
  }

  if (!values.preferredDate) {
    errors.preferredDate = "Please select a preferred viewing date.";
  } else {
    const selected = new Date(`${values.preferredDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(selected.getTime()) || selected < today) {
      errors.preferredDate = "Preferred date must be today or a future date.";
    }
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please enter a brief message (at least 10 characters).";
  }

  return errors;
}
