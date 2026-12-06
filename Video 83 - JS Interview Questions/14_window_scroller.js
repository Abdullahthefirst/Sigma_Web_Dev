/**
 * 14. The Window Scroller
 * Smoothly scrolls the browser window back to the top.
 */
function smoothScrollToTop(win = globalThis.window) {
    if (!win || typeof win.scrollTo !== "function") {
        throw new Error("window.scrollTo is not available in this environment.");
    }
    win.scrollTo({
        top: 0,
        behavior: "smooth",
    });
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { smoothScrollToTop };
}
