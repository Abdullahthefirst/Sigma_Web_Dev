/**
 * 1. The Magical Sorting Hat
 * Assigns each student name to a Hogwarts house based on name length:
 * - < 6: Gryffindor
 * - < 8: Hufflepuff
 * - < 12: Ravenclaw
 * - >= 12: Slytherin
 */
function getHouseForName(name) {
    if (name.length < 6) return "Gryffindor";
    if (name.length < 8) return "Hufflepuff";
    if (name.length < 12) return "Ravenclaw";
    return "Slytherin";
}

function assignHouses(students) {
    return students.map((student) => ({
        student,
        house: getHouseForName(student),
    }));
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { getHouseForName, assignHouses };
}

if (typeof require !== "undefined" && require.main === module) {
    const students = [
        "Shubh",
        "Anjali",
        "Shivani",
        "Shivangi",
        "Annapurna",
        "Shubham",
        "Krishnanendu",
        "Ravindranathan",
        "Kaif",
        "Emanuel",
    ];
    console.log(assignHouses(students));
}
