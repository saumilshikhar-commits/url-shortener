
import { test } from "node:test";
import assert from "node:assert/strict";

import validateUrl from "../src/utils/validateUrl.js";

// Test 1: Valid HTTP URL
test("should accept a valid HTTP URL", () => {
  const result = validateUrl("http://example.com");

  assert.equal(result.isValid, true);
  assert.equal(result.normalizedUrl, "http://example.com/");
});

// Test 2: Valid HTTPS URL
test("should accept a valid HTTPS URL", () => {
  const result = validateUrl("https://google.com");

  assert.equal(result.isValid, true);
});

// Test 3: Empty URL
test("should reject an empty URL", () => {
  const result = validateUrl("");

  assert.equal(result.isValid, false);
  assert.equal(result.message, "Please provide a URL");
});

// Test 4: Non-string input
test("should reject non-string input", () => {
  const result = validateUrl(123);

  assert.equal(result.isValid, false);
  assert.equal(result.message, "URL must be a string");
});

// Test 5: Invalid URL
test("should reject an invalid URL", () => {
  const result = validateUrl("not-a-url");

  assert.equal(result.isValid, false);
});

// Test 6: Unsafe protocol
test("should reject unsafe protocols", () => {
  const result = validateUrl("javascript:alert(1)");

  assert.equal(result.isValid, false);
  assert.equal(
    result.message,
    "Only HTTP and HTTPS URLs are allowed"
  );
});

// Test 7: Embedded username and password
test("should reject URLs containing credentials", () => {
  const result = validateUrl(
    "https://user:password@example.com"
  );

  assert.equal(result.isValid, false);
  assert.equal(
    result.message,
    "URLs containing usernames or passwords are not allowed"
  );
});

// Test 8: Trim unnecessary spaces
test("should trim spaces around a valid URL", () => {
  const result = validateUrl("  https://example.com  ");

  assert.equal(result.isValid, true);
  assert.equal(result.normalizedUrl, "https://example.com/");
});
