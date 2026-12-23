import request from "supertest";
import app from "../src/app.js";

describe("Bookmark API authorization", () => {
  const userOne = request.agent(app);
  const userTwo = request.agent(app);

  const firstUser = {
    name: "First User",
    email: "first@example.com",
    password: "TestPassword@123",
  };

  const secondUser = {
    name: "Second User",
    email: "second@example.com",
    password: "TestPassword@123",
  };

  let bookmarkId;

  beforeEach(async () => {
    await userOne
      .post("/api/auth/register")
      .send(firstUser);

    await userTwo
      .post("/api/auth/register")
      .send(secondUser);

    const response = await userOne
      .post("/api/bookmarks")
      .send({
        title: "Private Resource",
        url: "https://example.com/private",
        description: "A private bookmark",
      });

    expect(response.status).toBe(201);

    bookmarkId =
      response.body.data.bookmark._id;
  });

  it("should prevent another user from accessing a bookmark", async () => {
    const response = await userTwo
      .get(`/api/bookmarks/${bookmarkId}`);

    expect(response.status).toBe(404);
  });

  it("should prevent unauthenticated bookmark access", async () => {
    const response = await request(app)
      .get("/api/bookmarks");

    expect(response.status).toBe(401);
  });

  it("should allow the owner to access their bookmark", async () => {
    const response = await userOne
      .get(`/api/bookmarks/${bookmarkId}`);

    expect(response.status).toBe(200);
  });
});