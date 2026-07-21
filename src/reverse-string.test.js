import { reverseString } from "./reverse-string.js";

test("String reversed", () => {
	expect(reverseString("hello")).toBe("olleh");
});

test("Empty string", () => {
  expect(reverseString("")).toBe("");
});

test("Single character", () => {
  expect(reverseString("a")).toBe("a");
});

test("String with spaces", () => {
  expect(reverseString("hi there")).toBe("ereht ih");
});