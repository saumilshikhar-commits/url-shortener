
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  hashPassword,
  comparePassword,
} from "../src/utils/passwordUtils.js";

// Test 1: Password should be hashed
test("should hash a password", async () => {
  const password = "MyStrongPassword123";

  const hashedPassword = await hashPassword(password);

  assert.equal(typeof hashedPassword, "string");
  assert.notEqual(hashedPassword, password);
});

// Test 2: Correct password should match
test("should verify the correct password", async () => {
  const password = "MyStrongPassword123";

  const hashedPassword = await hashPassword(password);

  const result = await comparePassword(
    password,
    hashedPassword
  );

  assert.equal(result, true);
});

// Test 3: Incorrect password should not match
test("should reject an incorrect password", async () => {
  const hashedPassword = await hashPassword("CorrectPassword123");

  const result = await comparePassword(
    "WrongPassword123",
    hashedPassword
  );

  assert.equal(result, false);
});

// Test 4: Same password should produce different hashes
test("should generate different hashes for the same password", async () => {
  const password = "MyStrongPassword123";

  const firstHash = await hashPassword(password);
  const secondHash = await hashPassword(password);

  assert.notEqual(firstHash, secondHash);
});
