/**
 * 8. Async Array Mapping
 * Asynchronous function that takes an array of numbers and returns an array
 * of Promises, each resolving to num * 2 after a 500ms delay.
 */
async function asyncDoubleArray(numbers, delayMs = 500) {
    return numbers.map(
        (num) =>
            new Promise((resolve) => {
                setTimeout(() => resolve(num * 2), delayMs);
            })
    );
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { asyncDoubleArray };
}

if (typeof require !== "undefined" && require.main === module) {
    (async () => {
        const promises = await asyncDoubleArray([1, 2, 3, 4]);
        const results = await Promise.all(promises);
        console.log("Doubled after 500ms:", results);
    })();
}
