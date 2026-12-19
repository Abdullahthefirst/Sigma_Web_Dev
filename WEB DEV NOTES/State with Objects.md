- Most data from a backend is in the form of arrays or objects.

### Objects in `useState`
- When storing an object in `useState`, pass an initial object with its keys and values.
- Never mutate state directly (e.g., `obj.key4 = "value"` won't trigger a re-render). Instead, pass a new object copy using the spread operator (`...`):
  ```jsx
  setObj({ ...obj, key4: "value" });
  ```
  - `...obj` copies all existing properties, and `key4: "value"` overrides only `key4`.
- If `useState` holds a **nested object**, spread each level being updated:
  ```jsx
  setObj({
    ...obj,
    keyOuter: "value",
    innerObjectKey: {
      ...obj.innerObjectKey,
      innerKey: "value"
    }
  });
  ```
- Avoid naming your state variable `Object` (capital `O`), as it shadows JavaScript's built-in `Object` constructor.
- **Toggling** a value can be done with a boolean or ternary condition (e.g., `setIsOpen(!isOpen)` or `city === "Karachi" ? "Lahore" : "Karachi"`).

### Arrays in `useState`
- Do not use `fruits.push("Orange")` because it mutates state directly. Use the spread operator to create a new array instead:
  ```jsx
  const [fruits, setFruits] = useState(["Apple", "Mango"]);

  return (
    <div>
      {fruits.map((f, index) => (
        <p key={index}>{f}</p>
      ))}

      {/* Add an item */}
      <button onClick={() => setFruits([...fruits, "Orange"])}>
        Add Orange
      </button>
    </div>
  );
  ```
- The `.filter()` method creates a new array keeping only items that return `true` from the callback.
- To remove an item from an array (note: string comparison is case-sensitive, so `"Mango"` matches `"Mango"`):
  ```jsx
  setFruits(fruits.filter((f) => f !== "Mango"));
  ```
