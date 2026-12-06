/**
 * 3. The Mirror Mirror
 * Appends the reversed version of the original string to itself.
 */
function mirrorString(str) {
    const reversed = [...str].reverse().join("");
    return str + reversed;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { mirrorString };
}

if (typeof require !== "undefined" && require.main === module) {
    console.log(mirrorString("hello"));
    console.log(mirrorString("Sigma"));
}
