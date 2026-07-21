import { calculator } from "./calculator.js";

test('add', () => {
  expect(calculator.add(1, 1)).toBe(2);
});

test('subtract', () => {
  expect(calculator.subtract(1, 1)).toBe(0);
});

test('multiply', () => {
  expect(calculator.multiply(1, 1)).toBe(1);
});

test('divide', () => {
  expect(calculator.divide(4, 2)).toBe(2);
});

test('divide with floating point result', () => {
  expect(calculator.divide(1, 2)).toBeCloseTo(0.5);
});

test('divide by zero', () => {
  expect(() => (calculator.divide(1, 0))).toThrow(Error);
});