import { Elysia } from "elysia";

export const healthRoutes = new Elysia().get("/api/health", () => ({
  success: true,
  service: "aurelle-residences-backend",
  timestamp: new Date().toISOString(),
}));
