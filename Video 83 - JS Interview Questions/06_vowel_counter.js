/**
 * 6. The Vowel Counter
 * Counts the number of vowels (uppercase and lowercase) in a string.
 */
function countVowels(str) {
    let count = 0;
    const vowels = "aeiouAEIOU";
    for (const char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { countVowels };
}

if (typeof require !== "undefined" && require.main === module) {
    console.log("Sigma Web Dev:", countVowels("Sigma Web Dev"));
    console.log("AEIOUaeiou:", countVowels("AEIOUaeiou"));
}
