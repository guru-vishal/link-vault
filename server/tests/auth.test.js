import request from "supertest";
import app from "../src/app.js";

describe("Authentication API", () => {
  const agent = request.agent(app);

  const testUser = {
    name: "Test User",
    email: "testuser@example.com",
    password: "TestPassword@123",
  };

  describe("POST /api/auth/register", () => {
    it("should register a new user", async () => {
      const response = await agent
        .post("/api/auth/register")
        .send(testUser);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.headers["set-cookie"]).toBeDefined();
    });

    it("should reject duplicate email registration", async () => {
      await agent
        .post("/api/auth/register")
        .send(testUser);

      const response = await request(app)
        .post("/api/auth/register")
        .send(testUser);

      expect(response.status).toBe(409);
      expect(response.body.success).toBe(false);
    });
  });

  describe("GET /api/auth/me", () => {
    it("should return the authenticated user", async () => {
      await agent
        .post("/api/auth/register")
        .send(testUser);

      const response = await agent.get("/api/auth/me");

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });

    it("should reject unauthenticated requests", async () => {
      const response = await request(app)
        .get("/api/auth/me");

      expect(response.status).toBe(401);
    });
  });

  describe("POST /api/auth/login", () => {
    it("should log in with valid credentials", async () => {
      await request(app)
        .post("/api/auth/register")
        .send(testUser);

      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: testUser.email,
          password: testUser.password,
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.headers["set-cookie"]).toBeDefined();
    });

    it("should reject incorrect credentials", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: testUser.email,
          password: "WrongPassword@123",
        });

      expect(response.status).toBe(401);
    });
  });
});