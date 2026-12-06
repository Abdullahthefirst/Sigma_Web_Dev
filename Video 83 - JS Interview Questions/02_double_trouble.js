/**
 * 2. The Double Trouble
 * Doubles each element in an array. If consecutive elements are equal,
 * only the first one in the run is doubled; subsequent consecutive duplicates
 * are left unchanged.
 */
function doubleTrouble(arr) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        const current = arr[i];
        const isConsecutiveDuplicate = i > 0 && current === arr[i - 1];
        if (isConsecutiveDuplicate) {
            result.push(current);
        } else {
            result.push(typeof current === "number" ? current * 2 : current + current);
        }
    }
    return result;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { doubleTrouble };
}

if (typeof require !== "undefined" && require.main === module) {
    console.log(doubleTrouble([1, 2, 2, 3, 4, 4, 4, 5]));
}
