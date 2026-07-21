# Testing Practice

Practice project for [The Odin Project's JavaScript Testing course](https://www.theodinproject.com/lessons/node-path-javascript-testing-practice). The goal was to write functions and cover them with tests using Jest, configured to support ES6 `import`/`export` syntax via Babel.

## Functions

- **`capitalize(s)`** — returns a string with the first character capitalized.
- **`reverseString(s)`** — returns a string reversed.
- **`calculator`** — an object with `add`, `subtract`, `multiply`, and `divide` methods (division by zero throws an error).
- **`caesarCipher(s, shiftFactor)`** — shifts each letter in a string by `shiftFactor` positions, wrapping around the alphabet, preserving letter case, and leaving punctuation/spaces unchanged.
- **`analyzeArray(arr)`** — returns an object with the `average`, `min`, `max`, and `length` of a numeric array.

## Stack

- [Jest](https://jestjs.io/) — test runner
- [Babel](https://babeljs.io/) (`@babel/preset-env`) — allows Jest to work with ES6 `import`/`export` syntax