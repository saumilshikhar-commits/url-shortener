
import { test } from "node:test";
import assert from "node:assert/strict";

import validateExpiration from "../src/utils/validateExpiration.js";

// Test 1: Expiration is optional
test("should allow missing expiration date", () => {
  const result = validateExpiration(undefined);

  assert.equal(result.isValid, true);
  assert.equal(result.expirationDate, null);
});

// Test 2: Allow null expiration
test("should allow null expiration date", () => {
  const result = validateExpiration(null);

  assert.equal(result.isValid, true);
});

// Test 3: Allow empty expiration
test("should allow empty expiration date", () => {
  const result = validateExpiration("");

  assert.equal(result.isValid, true);
});

// Test 4: Accept a valid future ISO date
test("should accept a valid future expiration date", () => {
  const result = validateExpiration("2099-12-31T23:59:59Z");

  assert.equal(result.isValid, true);
  assert.ok(result.expirationDate instanceof Date);
});

// Test 5: Reject non-string input
test("should reject non-string expiration input", () => {
  const result = validateExpiration(123);

  assert.equal(result.isValid, false);
});

// Test 6: Reject invalid date format
test("should reject dates without timezone", () => {
  const result = validateExpiration("2099-12-31T23:59:59");

  assert.equal(result.isValid, false);
});

// Test 7: Reject past dates
test("should reject past expiration dates", () => {
  const result = validateExpiration("2020-01-01T00:00:00Z");

  assert.equal(result.isValid, false);
  assert.equal(
    result.message,
    "Expiration date must be in the future"
  );
});

// Test 8: Reject invalid calendar dates
test("should reject invalid calendar dates", () => {
  const result = validateExpiration("2099-02-30T12:00:00Z");

  assert.equal(result.isValid, false);
});

// Test 9: Accept timezone offset
test("should accept a future date with timezone offset", () => {
  const result = validateExpiration("2099-12-31T23:59:59+05:30");

  assert.equal(result.isValid, true);
});
