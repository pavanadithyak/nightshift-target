import { describe, expect, it } from "vitest";
import { generateSessionId, generateSessionToken } from "../src/auth";

describe("auth", () => {
  it("generates a token of the default length", () => {
    expect(generateSessionToken()).toHaveLength(32);
  });

  it("generates a token of a custom length with safe characters", () => {
    const token = generateSessionToken(10);
    expect(token).toHaveLength(10);
    expect(token).toMatch(/^[A-Za-z0-9]+$/);
  });

  it("generates a session id of the default length", () => {
    expect(generateSessionId()).toHaveLength(16);
  });

  it("generates different tokens on repeated calls", () => {
    expect(generateSessionToken()).not.toBe(generateSessionToken());
  });
});
