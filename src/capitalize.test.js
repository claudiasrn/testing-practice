import { capitalize } from "./capitalize.js";

test("First character capitalize", () => {
	expect(capitalize("hello")).toBe("Hello");
});

test("Already capitalized", () => {
  expect(capitalize("Hello")).toBe("Hello");
});

test("Empty string", () => {
  expect(capitalize("")).toBe("");
});

test("Single character", () => {
  expect(capitalize("a")).toBe("A");
});
