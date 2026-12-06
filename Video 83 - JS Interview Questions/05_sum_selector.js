/**
 * 5. The Sum Selector
 * Sums all numbers in an array until it encounters a negative number.
 */
function sumUntilNegative(numbers) {
    let sum = 0;
    for (const num of numbers) {
        if (num < 0) {
            break;
        }
        sum += num;
    }
    return sum;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { sumUntilNegative };
}

if (typeof require !== "undefined" && require.main === module) {
    console.log(sumUntilNegative([10, 20, 5, -3, 100]));
    console.log(sumUntilNegative([-1, 5, 10]));
}
