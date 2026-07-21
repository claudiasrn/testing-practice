export function analyzeArray(arr) {
    let result = {
        length: arr.length
    };

    let max = null;
    let min = null;
    for (let i = 0; i < arr.length; i++) {
        if (max === null) {
            min = arr[i];
            max = arr[i];
            continue;
        }

        if (arr[i] < min) min = arr[i];
        if (arr[i] > max) max = arr[i];
    }
    result.min = min;
    result.max = max;

    result.average = arr.reduce(
        (sum, num) => sum + num,
        0,
    ) / arr.length

    return result;
}