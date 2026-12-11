import type { BookingRequest, BookingResponse } from "@/types/booking";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:3001";

export async function submitBooking(
  payload: BookingRequest
): Promise<BookingResponse> {
  const response = await fetch(`${API_BASE_URL}/api/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => null)) as BookingResponse | null;

  if (!response.ok || !data?.success) {
    throw new Error(
      data?.message || "Unable to submit your viewing request. Please try again."
    );
  }

  return data;
}
