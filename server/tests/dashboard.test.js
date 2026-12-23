import request from "supertest";
import app from "../src/app.js";

import User from "../src/models/User.js";
import Bookmark from "../src/models/Bookmark.js";
import Collection from "../src/models/Collection.js";
import Tag from "../src/models/Tag.js";

describe("Dashboard API", () => {
  let agent;
  let user;

  const credentials = {
    name: "Dashboard Tester",
    email: "dashboard@example.com",
    password: "TestPassword@123",
  };

  beforeEach(async () => {
    agent = request.agent(app);

    await agent.post("/api/auth/register").send(credentials);

    user = await User.findOne({
      email: credentials.email,
    });

    const collection = await Collection.create({
      user: user._id,
      name: "Learning Resources",
    });

    const tag = await Tag.create({
      user: user._id,
      name: "JavaScript",
      color: "#facc15",
    });

    await Bookmark.create([
      {
        user: user._id,
        collection: collection._id,
        tags: [tag._id],
        title: "JavaScript Guide",
        url: "https://developer.mozilla.org/",
        domain: "developer.mozilla.org",
        readingStatus: "Unread",
      },
      {
        user: user._id,
        collection: collection._id,
        tags: [tag._id],
        title: "Node.js Guide",
        url: "https://nodejs.org/",
        domain: "nodejs.org",
        readingStatus: "Completed",
        isFavorite: true,
      },
    ]);
  });

  it("should return dashboard overview", async () => {
    const response = await agent.get("/api/dashboard/overview");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);

    const statistics = response.body.data.statistics;

    expect(statistics.totalBookmarks).toBe(2);
    expect(statistics.totalCollections).toBe(1);
    expect(statistics.totalTags).toBe(1);
    expect(statistics.favoriteBookmarks).toBe(1);
    expect(statistics.archivedBookmarks).toBe(0);
    expect(statistics.activeBookmarks).toBe(2);

    expect(statistics.readingStatus).toEqual({
      Unread: 1,
      Reading: 0,
      Completed: 1,
    });
  });

  it("should return reading status distribution", async () => {
    const response = await agent.get("/api/dashboard/reading-status");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toBeDefined();
  });

  it("should return bookmark activity", async () => {
    const response = await agent.get("/api/dashboard/activity?days=30");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toBeDefined();
  });

  it("should return top tags", async () => {
    const response = await agent.get("/api/dashboard/top-tags");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toBeDefined();
  });

  it("should return top collections", async () => {
    const response = await agent.get("/api/dashboard/top-collections");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toBeDefined();
  });

  it("should reject unauthenticated dashboard access", async () => {
    const response = await request(app).get("/api/dashboard/overview");

    expect(response.status).toBe(401);
  });

  it("should reject invalid activity date ranges", async () => {
    const response = await agent.get("/api/dashboard/activity?days=500");

    expect(response.status).toBe(400);
  });
});
