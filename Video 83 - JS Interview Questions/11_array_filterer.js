/**
 * 11. The Array Filterer
 * Filters an array of product objects using a criterion:
 * - function predicate: product => boolean
 * - object of key/value pairs: e.g. { category: "electronics", inStock: true }
 * - string search query: case-insensitive substring match against string fields
 */
function filterProducts(products, criterion) {
    if (typeof criterion === "function") {
        return products.filter(criterion);
    }

    if (typeof criterion === "string") {
        const query = criterion.trim().toLowerCase();
        return products.filter((product) =>
            Object.values(product).some(
                (val) => typeof val === "string" && val.toLowerCase().includes(query)
            )
        );
    }

    if (criterion && typeof criterion === "object") {
        const entries = Object.entries(criterion);
        return products.filter((product) =>
            entries.every(([key, value]) => product[key] === value)
        );
    }

    return [...products];
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { filterProducts };
}

if (typeof require !== "undefined" && require.main === module) {
    const catalog = [
        { id: 1, name: "Laptop", category: "electronics", price: 999, inStock: true },
        { id: 2, name: "Desk Chair", category: "furniture", price: 199, inStock: false },
        { id: 3, name: "Headphones", category: "electronics", price: 149, inStock: true },
    ];
    console.log("By object:", filterProducts(catalog, { category: "electronics", inStock: true }));
    console.log("By query:", filterProducts(catalog, "chair"));
    console.log("By predicate:", filterProducts(catalog, (p) => p.price < 200));
}
