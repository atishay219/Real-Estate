import { t } from "elysia";

export const bookingRequestSchema = t.Object({
  fullName: t.String({ minLength: 2, maxLength: 100 }),
  email: t.String({ format: "email", maxLength: 160 }),
  phone: t.String({ minLength: 7, maxLength: 24 }),
  preferredDate: t.String({ minLength: 8, maxLength: 32 }),
  message: t.String({ minLength: 10, maxLength: 1500 }),
  apartmentId: t.Optional(t.String({ maxLength: 40 })),
  apartmentLabel: t.Optional(t.String({ maxLength: 120 })),
  floorId: t.Optional(t.String({ maxLength: 40 })),
  floorLabel: t.Optional(t.String({ maxLength: 80 })),
  website: t.Optional(t.String({ maxLength: 200 })),
});

export type BookingInput = typeof bookingRequestSchema.static;
