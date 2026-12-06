/**
 * 10. The Coffee Machine
 * Simulates brewing coffee asynchronously and resolves with a ready message
 * after a random delay.
 */
async function brewCoffee(coffeeType, minDelayMs = 300, maxDelayMs = 1500) {
    const delay =
        Math.floor(Math.random() * (maxDelayMs - minDelayMs + 1)) + minDelayMs;
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Your ${coffeeType} is ready! (brewed in ${delay}ms)`);
        }, delay);
    });
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { brewCoffee };
}

if (typeof require !== "undefined" && require.main === module) {
    (async () => {
        const message = await brewCoffee("Cappuccino");
        console.log(message);
    })();
}
