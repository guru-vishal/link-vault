import request from "supertest";
import app from "../src/app.js";

describe("CSRF Protection", () => {
  const validOrigin = process.env.CLIENT_URL;

  it("should allow requests from the configured frontend origin", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .set("Origin", validOrigin)
      .send({
        name: "CSRF Test",
        email: "csrf-valid@example.com",
        password: "Password123!",
      });

    expect(response.status).toBe(201);
  });

  it("should reject requests from an unknown origin", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .set("Origin", "https://malicious.example")
      .send({
        name: "CSRF Test",
        email: "csrf-invalid@example.com",
        password: "Password123!",
      });

    expect(response.status).toBe(403);
    expect(response.body.message).toBe(
      "Request origin is not allowed"
    );
  });

  it("should allow requests without Origin in test environment", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "CSRF Test",
        email: "csrf-no-origin@example.com",
        password: "Password123!",
      });

    expect(response.status).toBe(201);
  });
});