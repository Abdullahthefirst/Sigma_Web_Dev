/**
 * 12. The Token Manager
 * Stores an authentication token in localStorage along with an expiration timestamp.
 */
function setAuthToken(
    token,
    expiresInSeconds = 3600,
    storage = globalThis.localStorage
) {
    if (!storage) {
        throw new Error("localStorage is not available in this environment.");
    }
    const payload = {
        token,
        expiresAt: Date.now() + expiresInSeconds * 1000,
    };
    storage.setItem("authToken", JSON.stringify(payload));
}

function getAuthToken(storage = globalThis.localStorage) {
    if (!storage) {
        return null;
    }
    const raw = storage.getItem("authToken");
    if (!raw) {
        return null;
    }
    const parsed = JSON.parse(raw);
    if (Date.now() > parsed.expiresAt) {
        storage.removeItem("authToken");
        return null;
    }
    return parsed.token;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { setAuthToken, getAuthToken };
}
