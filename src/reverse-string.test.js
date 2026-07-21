import { reverseString } from "./reverse-string.js";

test('String reversed', () => {
  expect(reverseString("hello")).toBe("olleh");
});