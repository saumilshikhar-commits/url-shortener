
import { test } from "node:test";
import assert from "node:assert/strict";

import validateShortCode from "../src/utils/validateShortCode.js";

// Test 1: Custom short code is optional
test("should allow an undefined short code", () => {
  const result = validateShortCode(undefined);

  assert.equal(result.isValid, true);
  assert.equal(result.normalizedCode, null);
});

// Test 2: Valid short code
test("should accept a valid short code", () => {
  const result = validateShortCode("abc123");

  assert.equal(result.isValid, true);
  assert.equal(result.normalizedCode, "abc123");
});

// Test 3: Convert uppercase to lowercase
test("should convert short code to lowercase", () => {
  const result = validateShortCode("MyCode");

  assert.equal(result.isValid, true);
  assert.equal(result.normalizedCode, "mycode");
});

// Test 4: Trim surrounding spaces
test("should trim surrounding spaces", () => {
  const result = validateShortCode("  mycode  ");

  assert.equal(result.isValid, true);
  assert.equal(result.normalizedCode, "mycode");
});

// Test 5: Reject non-string input
test("should reject non-string input", () => {
  const result = validateShortCode(123);

  assert.equal(result.isValid, false);
});

// Test 6: Reject short codes below 3 characters
test("should reject short codes shorter than 3 characters", () => {
  const result = validateShortCode("ab");

  assert.equal(result.isValid, false);
});

// Test 7: Reject short codes above 30 characters
test("should reject short codes longer than 30 characters", () => {
  const result = validateShortCode("a".repeat(31));

  assert.equal(result.isValid, false);
});

// Test 8: Allow hyphens and underscores
test("should allow hyphens and underscores", () => {
  const result = validateShortCode("my_code-123");

  assert.equal(result.isValid, true);
});

// Test 9: Reject special characters
test("should reject special characters", () => {
  const result = validateShortCode("my@code");

  assert.equal(result.isValid, false);
});

// Test 10: Reject reserved code api
test("should reject reserved code api", () => {
  const result = validateShortCode("api");

  assert.equal(result.isValid, false);
});

// Test 11: Reject reserved code favicon
test("should reject reserved code favicon", () => {
  const result = validateShortCode("favicon");

  assert.equal(result.isValid, false);
});
