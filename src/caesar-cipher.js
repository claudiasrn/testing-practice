export function caesarCipher(s, shiftFactor) {
	let shiftedString = "";

	for (let i = 0; i < s.length; i++) {
		const code = s.charCodeAt(i);

		if (isAlpha(code)) {
			let shifted;
			if (isLowerCase(code)) {
				shifted = shiftLowerCase(code, shiftFactor);
			} else {
				shifted = shiftUpperCase(code, shiftFactor);
			}
			shiftedString = shiftedString + String.fromCharCode(shifted);
		} else {
			shiftedString = shiftedString + s.charAt(i);
		}
	}
	return shiftedString;
}

function isLowerCase(code) {
	return code >= 97 && code <= 122;
}

function isUpperCase(code) {
	return code >= 65 && code <= 90;
}

function isAlpha(code) {
	return isUpperCase(code) || isLowerCase(code);
}

function shiftLowerCase(code, shiftFactor) {
	return ((code - 97 + shiftFactor) % 26) + 97;
}

function shiftUpperCase(code, shiftFactor) {
	return ((code - 65 + shiftFactor) % 26) + 65;
}
