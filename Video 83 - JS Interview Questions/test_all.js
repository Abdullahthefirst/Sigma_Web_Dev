const assert = require("node:assert/strict");

const { assignHouses } = require("./01_magical_sorting_hat");
const { doubleTrouble } = require("./02_double_trouble");
const { mirrorString } = require("./03_mirror_mirror");
const { isValidPassword } = require("./04_password_validator");
const { sumUntilNegative } = require("./05_sum_selector");
const { countVowels } = require("./06_vowel_counter");
const {
    saveNoteToLocalStorage,
    getNoteFromLocalStorage,
} = require("./07_local_storage_manager");
const { asyncDoubleArray } = require("./08_async_array_mapping");
const { placeOrder } = require("./09_async_shopper");
const { brewCoffee } = require("./10_coffee_machine");
const { filterProducts } = require("./11_array_filterer");
const { setAuthToken, getAuthToken } = require("./12_token_manager");
const { calculateTotal } = require("./13_shopping_cart_totalizer");
const { smoothScrollToTop } = require("./14_window_scroller");

function createMockStorage() {
    const store = new Map();
    return {
        getItem(key) {
            return store.has(key) ? store.get(key) : null;
        },
        setItem(key, value) {
            store.set(key, String(value));
        },
        removeItem(key) {
            store.delete(key);
        },
    };
}

async function runTests() {
    // 1. Magical Sorting Hat
    assert.deepEqual(
        assignHouses(["Shubh", "Shubham", "Annapurna", "Krishnanendu"]),
        [
            { student: "Shubh", house: "Gryffindor" },
            { student: "Shubham", house: "Hufflepuff" },
            { student: "Annapurna", house: "Ravenclaw" },
            { student: "Krishnanendu", house: "Slytherin" },
        ]
    );

    // 2. Double Trouble
    assert.deepEqual(doubleTrouble([1, 2, 2, 3, 4, 4, 4, 5]), [2, 4, 2, 6, 8, 4, 4, 10]);
    assert.deepEqual(doubleTrouble([]), []);

    // 3. Mirror Mirror
    assert.equal(mirrorString("hello"), "helloolleh");
    assert.equal(mirrorString("abc"), "abccba");

    // 4. Password Validator
    assert.equal(isValidPassword("StrongPass1"), true);
    assert.equal(isValidPassword("weakpass1"), false);
    assert.equal(isValidPassword("WEAKPASS1"), false);
    assert.equal(isValidPassword("NoDigitsHere"), false);
    assert.equal(isValidPassword("Short1A"), false);

    // 5. Sum Selector
    assert.equal(sumUntilNegative([10, 20, 5, -3, 100]), 35);
    assert.equal(sumUntilNegative([-1, 5, 10]), 0);
    assert.equal(sumUntilNegative([1, 2, 3]), 6);

    // 6. Vowel Counter
    assert.equal(countVowels("Sigma Web Dev"), 4);
    assert.equal(countVowels("AEIOUaeiou"), 10);
    assert.equal(countVowels("rhythm"), 0);

    // 7. Local Storage Manager
    const noteStorage = createMockStorage();
    const note = { id: 1, title: "Study", body: "Finish Video 83" };
    saveNoteToLocalStorage(note, noteStorage);
    assert.deepEqual(getNoteFromLocalStorage(noteStorage), note);

    // 8. Async Array Mapping (default 500ms delay)
    const start = Date.now();
    const promiseArr = await asyncDoubleArray([1, 2, 3]);
    assert.equal(Array.isArray(promiseArr), true);
    assert.equal(promiseArr.length, 3);
    assert.equal(promiseArr[0] instanceof Promise, true);
    const doubled = await Promise.all(promiseArr);
    const elapsed = Date.now() - start;
    assert.deepEqual(doubled, [2, 4, 6]);
    assert.equal(elapsed >= 480, true);

    // 9. Asynchronous Shopper
    const orderMsg = await placeOrder("Mechanical Keyboard", 20, 40);
    assert.match(orderMsg, /Mechanical Keyboard/);

    // 10. Coffee Machine
    const coffeeMsg = await brewCoffee("Espresso", 20, 40);
    assert.match(coffeeMsg, /Espresso/);

    // 11. Array Filterer
    const products = [
        { name: "Laptop", category: "electronics", price: 1000, inStock: true },
        { name: "Phone", category: "electronics", price: 500, inStock: false },
        { name: "Chair", category: "furniture", price: 150, inStock: true },
    ];
    assert.deepEqual(
        filterProducts(products, { category: "electronics", inStock: true }),
        [{ name: "Laptop", category: "electronics", price: 1000, inStock: true }]
    );
    assert.deepEqual(filterProducts(products, "chair"), [
        { name: "Chair", category: "furniture", price: 150, inStock: true },
    ]);
    assert.deepEqual(
        filterProducts(products, (p) => p.price <= 500).length,
        2
    );

    // 12. Token Manager
    const authStorage = createMockStorage();
    setAuthToken("secret-token", 60, authStorage);
    assert.equal(getAuthToken(authStorage), "secret-token");
    setAuthToken("expired-token", -1, authStorage);
    assert.equal(getAuthToken(authStorage), null);

    // 13. Shopping Cart Totalizer
    assert.equal(
        calculateTotal([
            { name: "Keyboard", price: 50, quantity: 2 },
            { name: "Mouse", price: 25, quantity: 3 },
        ]),
        175
    );
    assert.equal(calculateTotal([]), 0);

    // 14. Window Scroller
    let scrollArgs = null;
    const mockWindow = {
        scrollTo(opts) {
            scrollArgs = opts;
        },
    };
    smoothScrollToTop(mockWindow);
    assert.deepEqual(scrollArgs, { top: 0, behavior: "smooth" });

    console.log("All 14 problem tests passed!");
}

runTests().catch((err) => {
    console.error(err);
    process.exit(1);
});
