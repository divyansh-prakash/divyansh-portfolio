import { expect, test } from "vitest";
import { isValidEmail } from "./check-email";

test("accepts a normal email", () => {
  expect(isValidEmail("priya@example.com")).toBe(true);
});

test("rejects an email with no @", () => {
  expect(isValidEmail("priya.example.com")).toBe(false);
});

test("rejects an email with double dots in the domain", () => {
  expect(isValidEmail("priya@example..com")).toBe(false);
});
