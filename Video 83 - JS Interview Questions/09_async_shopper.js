/**
 * 9. The Asynchronous Shopper
 * Simulates placing an order asynchronously and resolves with an order
 * confirmation message after a random delay.
 */
async function placeOrder(item, minDelayMs = 300, maxDelayMs = 1500) {
    const delay =
        Math.floor(Math.random() * (maxDelayMs - minDelayMs + 1)) + minDelayMs;
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Order confirmed for "${item}" (processed in ${delay}ms).`);
        }, delay);
    });
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { placeOrder };
}

if (typeof require !== "undefined" && require.main === module) {
    (async () => {
        const confirmation = await placeOrder("Wireless Headphones");
        console.log(confirmation);
    })();
}
