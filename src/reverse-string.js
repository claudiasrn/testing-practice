export function reverseString(s) {
    let reversedString = "";

    for (let i = s.length - 1; i >= 0; i--) {
        reversedString = reversedString + s.charAt(i);
    }

    return reversedString;
}