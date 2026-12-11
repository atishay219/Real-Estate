import { Elysia } from "elysia";
import { bookingRequestSchema } from "../schemas/booking.schema";
import {
  handleBookingHealth,
  handleCreateBooking,
} from "../controllers/booking.controller";

export const bookingRoutes = new Elysia({ prefix: "/api/bookings" })
  .get("/health", ({ set }) => handleBookingHealth(set))
  .post(
    "/",
    ({ body, request, set, server }) => {
      const forwarded = request.headers.get("x-forwarded-for");
      const ip =
        forwarded?.split(",")[0]?.trim() ||
        server?.requestIP(request)?.address ||
        "unknown";
      return handleCreateBooking(body, ip, set);
    },
    {
      body: bookingRequestSchema,
    }
  );
