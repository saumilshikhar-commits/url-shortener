
import { test } from "node:test";
import assert from "node:assert/strict";

import errorHandler from "../src/middleware/errorHandler.js";

const runErrorHandler = (error) => {
  const req = {};
  let response;

  const res = {
    status(code) {
      response = { statusCode: code };
      return this;
    },

    json(data) {
      response.data = data;
      return response;
    },
  };

  errorHandler(error, req, res, () => {});

  return response;
};

// Test 1: Duplicate MongoDB key
test("should handle duplicate MongoDB key errors", () => {
  const result = runErrorHandler({ code: 11000 });

  assert.equal(result.statusCode, 409);
  assert.equal(result.data.message, "A record with this value already exists");
});

// Test 2: Mongoose validation error
test("should handle Mongoose validation errors", () => {
  const error = new Error("Validation failed");
  error.name = "ValidationError";

  const result = runErrorHandler(error);

  assert.equal(result.statusCode, 400);
  assert.equal(result.data.message, "Database validation failed");
});

// Test 3: Invalid MongoDB ID
test("should handle CastError", () => {
  const error = new Error("Invalid ID");
  error.name = "CastError";

  const result = runErrorHandler(error);

  assert.equal(result.statusCode, 400);
  assert.equal(result.data.message, "Invalid resource identifier");
});

// Test 4: Oversized request body
test("should handle oversized request bodies", () => {
  const error = new Error("Too large");
  error.type = "entity.too.large";

  const result = runErrorHandler(error);

  assert.equal(result.statusCode, 413);
});

// Test 5: Invalid JSON
test("should handle invalid JSON errors", () => {
  const error = new SyntaxError("Unexpected token");
  error.status = 400;

  const result = runErrorHandler(error);

  assert.equal(result.statusCode, 400);
  assert.equal(result.data.message, "Invalid JSON request body");
});

// Test 6: Unexpected server error
test("should hide internal server error details", () => {
  const error = new Error("Database password leaked");

  const result = runErrorHandler(error);

  assert.equal(result.statusCode, 500);
  assert.equal(result.data.message, "Internal Server Error");
  assert.equal(result.data.message.includes("password"), false);
});

// Test 7: Known client error
test("should preserve known client error messages", () => {
  const error = new Error("Access denied");
  error.statusCode = 403;

  const result = runErrorHandler(error);

  assert.equal(result.statusCode, 403);
  assert.equal(result.data.message, "Access denied");
});
