import { caesarCipher } from "./caesar-cipher.js";

test("Wrapping", () => {
	expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("Case preservation", () => {
	expect(caesarCipher("xyZ", 3)).toBe("abC");
});

test("Unchanged punctuation, spaces", () => {
	expect(caesarCipher("xy .Z", 3)).toBe("ab .C");
});
