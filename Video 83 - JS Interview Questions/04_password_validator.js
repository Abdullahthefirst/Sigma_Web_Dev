/**
 * 4. The Password Validator
 * Checks that a password is at least 8 characters long, contains both
 * uppercase and lowercase letters, and includes at least one digit.
 */
function isValidPassword(password) {
    if (typeof password !== "string" || password.length < 8) {
        return false;
    }
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasDigit = /\d/.test(password);
    return hasUppercase && hasLowercase && hasDigit;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { isValidPassword };
}

if (typeof require !== "undefined" && require.main === module) {
    console.log("StrongPass1:", isValidPassword("StrongPass1"));
    console.log("weakpass:", isValidPassword("weakpass"));
    console.log("Short1A:", isValidPassword("Short1A"));
}
