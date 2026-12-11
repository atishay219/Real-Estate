import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { getEnvConfig } from "./config/env";
import { healthRoutes } from "./routes/health.routes";
import { bookingRoutes } from "./routes/booking.routes";
import { errorResponse } from "./utils/response";

const env = getEnvConfig();

const allowedOrigins = env.frontendUrl
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const app = new Elysia()
  .use(
    cors({
      origin: allowedOrigins,
      methods: ["GET", "POST", "OPTIONS"],
      allowedHeaders: ["Content-Type"],
    })
  )
  .onError(({ code, set }) => {
    if (code === "VALIDATION" || code === "PARSE") {
      set.status = 400;
      return errorResponse("Please check your form fields and try again.");
    }
    if (code === "NOT_FOUND") {
      set.status = 404;
      return errorResponse("Endpoint not found.");
    }
    set.status = 500;
    return errorResponse("Unable to process your request. Please try again.");
  })
  .use(healthRoutes)
  .use(bookingRoutes)
  .listen(env.port);

console.log(`Aurelle backend listening on port ${app.server?.port ?? env.port}`);
