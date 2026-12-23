import request from "supertest";
import app from "../src/app.js";

import User from "../src/models/User.js";
import Collection from "../src/models/Collection.js";
import Bookmark from "../src/models/Bookmark.js";

describe("Public Collection API", () => {
  let user;
  let collection;
  const shareId = "a".repeat(64);

  beforeEach(async () => {
    user = await User.create({
      name: "Collection Owner",
      email: "owner@example.com",
      password: "TestPassword@123",
    });

    collection = await Collection.create({
      user: user._id,
      name: "Development Resources",
      description: "Useful development links",
      visibility: "public",
      shareId,
    });
  });

  it("should return a public collection without authentication", async () => {
    const response = await request(app)
      .get(`/api/public/collections/${shareId}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.collection.name)
      .toBe("Development Resources");
  });

  it("should return 404 for a private collection", async () => {
    collection.visibility = "private";
    collection.shareId = null;
    await collection.save();

    const response = await request(app)
      .get(`/api/public/collections/${shareId}`);

    expect(response.status).toBe(404);
  });

  it("should not expose the collection owner's user ID", async () => {
    const response = await request(app)
      .get(`/api/public/collections/${shareId}`);

    expect(response.status).toBe(200);
    expect(response.body.data.collection.user).toBeUndefined();
  });

  it("should exclude archived bookmarks", async () => {
    await Bookmark.create([
      {
        user: user._id,
        collection: collection._id,
        title: "Active Resource",
        url: "https://example.com/active",
        domain: "example.com",
        isArchived: false,
      },
      {
        user: user._id,
        collection: collection._id,
        title: "Archived Resource",
        url: "https://example.com/archived",
        domain: "example.com",
        isArchived: true,
      },
    ]);

    const response = await request(app)
      .get(`/api/public/collections/${shareId}`);

    expect(response.status).toBe(200);

    const bookmarks = response.body.data.collection.bookmarks;

    expect(bookmarks).toHaveLength(1);
    expect(bookmarks[0].title).toBe("Active Resource");
  });

  it("should reject malformed share IDs", async () => {
    const response = await request(app)
      .get("/api/public/collections/invalid-id");

    expect(response.status).toBe(400);
  });
});