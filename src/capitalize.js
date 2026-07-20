export function capitalize(s) {
    const firstChar = s.slice(0,1).toUpperCase();
    const rest = s.slice(1)
    return firstChar + rest;
}