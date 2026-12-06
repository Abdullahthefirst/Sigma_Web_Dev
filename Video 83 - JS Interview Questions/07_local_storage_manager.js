/**
 * 7. The Local Storage Manager
 * Saves a note object to the browser's localStorage under the "note" key.
 */
function saveNoteToLocalStorage(note, storage = globalThis.localStorage) {
    if (!storage) {
        throw new Error("localStorage is not available in this environment.");
    }
    storage.setItem("note", JSON.stringify(note));
}

function getNoteFromLocalStorage(storage = globalThis.localStorage) {
    if (!storage) {
        return null;
    }
    const raw = storage.getItem("note");
    return raw ? JSON.parse(raw) : null;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { saveNoteToLocalStorage, getNoteFromLocalStorage };
}
