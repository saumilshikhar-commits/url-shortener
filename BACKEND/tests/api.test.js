
import { test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../app.js";

// Test 1: API health check
test("GET / should return API running status", async () => {
  const response = await request(app).get("/");

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(
    response.body.message,
    "URL Shortener API is running!"
  );
});

// Test 2: Unknown route
test("GET unknown route should return 404", async () => {
  const response = await request(app).get("/this/route/does/not/exist");

  assert.equal(response.status, 404);
});

// Test 3: Block URL creation without authentication
test("POST /api/create should reject unauthenticated requests", async () => {
  const response = await request(app)
    .post("/api/create")
    .send({ originalUrl: "https://example.com" });

  assert.equal(response.status, 401);
});

// Test 4: Block dashboard access without authentication
test("GET /api/dashboard should reject unauthenticated requests", async () => {
  const response = await request(app).get("/api/dashboard");

  assert.equal(response.status, 401);
});

// Test 5: Block user's URL list without authentication
test("GET /api/my-urls should reject unauthenticated requests", async () => {
  const response = await request(app).get("/api/my-urls");

  assert.equal(response.status, 401);
});

// Test 6: Block profile access without authentication
test("GET /api/auth/me should reject unauthenticated requests", async () => {
  const response = await request(app).get("/api/auth/me");

  assert.equal(response.status, 401);
});

// Test 7: Reject registration without name
test("POST /api/auth/register should reject missing name", async () => {
  const response = await request(app)
    .post("/api/auth/register")
    .send({
      email: "test@example.com",
      password: "StrongPassword123",
    });

  assert.equal(response.status, 400);
});

// Test 8: Reject invalid email
test("POST /api/auth/register should reject invalid email", async () => {
  const response = await request(app)
    .post("/api/auth/register")
    .send({
      name: "Test User",
      email: "invalid-email",
      password: "StrongPassword123",
    });

  assert.equal(response.status, 400);
});

// Test 9: Reject weak password
test("POST /api/auth/register should reject weak password", async () => {
  const response = await request(app)
    .post("/api/auth/register")
    .send({
      name: "Test User",
      email: "test@example.com",
      password: "123",
    });

  assert.equal(response.status, 400);
});

// Test 10: Reject login without password
test("POST /api/auth/login should reject missing password", async () => {
  const response = await request(app)
    .post("/api/auth/login")
    .send({
      email: "test@example.com",
    });

  assert.equal(response.status, 400);
});


test("POST /api/auth/login should reject malformed JSON", async () => {
  const response = await request(app)
    .post("/api/auth/login")
    .set("Content-Type", "application/json")
    .send('{"email": "test@example.com",');

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Invalid JSON request body");
});


test("POST /api/auth/login should reject oversized request bodies", async () => {
  const largePayload = {
    email: "test@example.com",
    password: "A".repeat(15 * 1024),
  };

  const response = await request(app)
    .post("/api/auth/login")
    .send(largePayload);

  assert.equal(response.status, 413);
  assert.equal(response.body.success, false);
  assert.equal(
    response.body.message,
    "Request body is too large. Maximum allowed size is 10KB."
  );
});
