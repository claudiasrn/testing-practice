import { analyzeArray } from "./analyze-array.js";

test("Array analyzed", () => {
	expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
		average: 4,
		min: 1,
		max: 8,
		length: 6,
	});
});

test("Single element array", () => {
	expect(analyzeArray([5])).toEqual({
		average: 5,
		min: 5,
		max: 5,
		length: 1,
	});
});

test("Array with negative numbers", () => {
	expect(analyzeArray([-3, 5, -1, 8])).toEqual({
		average: 2.25,
		min: -3,
		max: 8,
		length: 4,
	});
});
