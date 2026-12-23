import request from "supertest";
import app from "../src/app.js";

import User from "../src/models/User.js";
import Tag from "../src/models/Tag.js";
import Bookmark from "../src/models/Bookmark.js";

describe("Tag API", () => {
  let agent;
  let user;

  const credentials = {
    name: "Tag Tester",
    email: "tagtester@example.com",
    password: "TestPassword@123",
  };

  beforeEach(async () => {
    agent = request.agent(app);

    await agent
      .post("/api/auth/register")
      .send(credentials);

    user = await User.findOne({
      email: credentials.email,
    });
  });

  it("should create a tag", async () => {
    const response = await agent
      .post("/api/tags")
      .send({
        name: "JavaScript",
        color: "#facc15",
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);

    const tag = await Tag.findOne({
      user: user._id,
      name: "JavaScript",
    });

    expect(tag).not.toBeNull();
    expect(tag.color).toBe("#facc15");
  });

  it("should retrieve the user's tags", async () => {
    await Tag.create({
      user: user._id,
      name: "React",
      color: "#61dafb",
    });

    const response = await agent.get("/api/tags");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.tags).toHaveLength(1);
  });

  it("should reject unauthenticated tag access", async () => {
    const response = await request(app)
      .get("/api/tags");

    expect(response.status).toBe(401);
  });

  it("should prevent another user from accessing a tag", async () => {
    const tag = await Tag.create({
      user: user._id,
      name: "Private Tag",
    });

    const secondAgent = request.agent(app);

    await secondAgent
      .post("/api/auth/register")
      .send({
        name: "Another User",
        email: "taganother@example.com",
        password: "TestPassword@123",
      });

    const response = await secondAgent
      .get(`/api/tags/${tag._id}`);

    expect(response.status).toBe(404);
  });

  it("should remove tag references from bookmarks when deleting a tag", async () => {
    const tag = await Tag.create({
      user: user._id,
      name: "Backend",
    });

    const bookmark = await Bookmark.create({
      user: user._id,
      title: "Node.js Documentation",
      url: "https://nodejs.org/",
      domain: "nodejs.org",
      tags: [tag._id],
    });

    const response = await agent
      .delete(`/api/tags/${tag._id}`);

    expect(response.status).toBe(200);

    const deletedTag = await Tag.findById(tag._id);
    const updatedBookmark = await Bookmark.findById(
      bookmark._id
    );

    expect(deletedTag).toBeNull();
    expect(updatedBookmark.tags).not.toContainEqual(tag._id);
    expect(updatedBookmark.tags).toHaveLength(0);
  });
});