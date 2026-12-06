/**
 * 13. The Shopping Cart Totalizer
 * Calculates the total cost of items in a shopping cart given price and quantity.
 */
function calculateTotal(cart) {
    return cart.reduce((total, item) => {
        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 0;
        return total + price * quantity;
    }, 0);
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { calculateTotal };
}

if (typeof require !== "undefined" && require.main === module) {
    const cart = [
        { name: "Keyboard", price: 49.99, quantity: 1 },
        { name: "USB Cable", price: 9.5, quantity: 3 },
    ];
    console.log("Total:", calculateTotal(cart));
}
