import request from "supertest";
import app from "../src/app.js";

import User from "../src/models/User.js";
import Collection from "../src/models/Collection.js";
import Bookmark from "../src/models/Bookmark.js";

describe("Collection API", () => {
  let agent;
  let user;
  let collectionId;

  const credentials = {
    name: "Collection Tester",
    email: "collection@example.com",
    password: "TestPassword@123",
  };

  beforeEach(async () => {
    agent = request.agent(app);

    const response = await agent
      .post("/api/auth/register")
      .send(credentials);

    expect(response.status).toBe(201);

    user = await User.findOne({
      email: credentials.email,
    });
  });

  it("should create a collection", async () => {
    const response = await agent
      .post("/api/collections")
      .send({
        name: "Development Resources",
        description: "Useful development links",
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);

    collectionId = response.body.data.collection._id;

    const savedCollection = await Collection.findById(collectionId);

    expect(savedCollection).not.toBeNull();
    expect(savedCollection.user.toString()).toBe(user._id.toString());
  });

  it("should retrieve the user's collections", async () => {
    await Collection.create({
      user: user._id,
      name: "Programming",
      description: "Programming resources",
    });

    const response = await agent.get("/api/collections");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.collections).toHaveLength(1);
  });

  it("should reject unauthenticated collection access", async () => {
    const response = await request(app)
      .get("/api/collections");

    expect(response.status).toBe(401);
  });

  it("should prevent another user from accessing a collection", async () => {
    const collection = await Collection.create({
      user: user._id,
      name: "Private Collection",
    });

    const secondAgent = request.agent(app);

    await secondAgent
      .post("/api/auth/register")
      .send({
        name: "Another User",
        email: "another@example.com",
        password: "TestPassword@123",
      });

    const response = await secondAgent
      .get(`/api/collections/${collection._id}`);

    expect(response.status).toBe(404);
  });

  it("should preserve bookmarks when deleting a collection", async () => {
    const collection = await Collection.create({
      user: user._id,
      name: "Resources to Preserve",
    });

    const bookmark = await Bookmark.create({
      user: user._id,
      collection: collection._id,
      title: "Important Resource",
      url: "https://example.com/resource",
      domain: "example.com",
    });

    const response = await agent
      .delete(`/api/collections/${collection._id}`);

    expect(response.status).toBe(200);

    const deletedCollection = await Collection.findById(
      collection._id
    );

    const preservedBookmark = await Bookmark.findById(
      bookmark._id
    );

    expect(deletedCollection).toBeNull();
    expect(preservedBookmark).not.toBeNull();
    expect(preservedBookmark.collection).toBeNull();
  });
});