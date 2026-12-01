import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../app";

const app = createApp();

describe("API shell", () => {
  it("reports health without authentication", async () => {
    const response = await request(app).get("/health");
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ status: "ok", service: "user-api" });
  });

  it("uses the standard error contract for unknown routes", async () => {
    const response = await request(app).get("/api/v1/does-not-exist");
    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.error.code).toBe("NOT_FOUND");
  });

  it("rejects unauthenticated protected routes with 401", async () => {
    const response = await request(app).get("/api/v1/roles");
    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe("UNAUTHORIZED");
  });

  it("keeps disabled Phase 2 features unreachable", async () => {
    const response = await request(app).get("/api/v1/video/lessons");
    expect(response.status).toBe(404);
  });
});
