import { capitalize } from "./capitalize.js";

test('First character capitalize', () => {
  expect(capitalize("hello")).toBe("Hello");
});