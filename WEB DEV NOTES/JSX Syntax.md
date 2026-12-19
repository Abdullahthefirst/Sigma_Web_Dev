- **JSX** combines JavaScript and HTML-like markup into a single syntax.
- A component's `return` can only have **one root parent element** (e.g., wrap items in a `<div>` or a Fragment `<>...</>`).
- Every tag must be closed, including void/self-closing tags like `<br />` or `<img />`.
- HTML attributes use camelCase in JSX:
  - HTML: `onclick`, `tabindex`, `readonly`, `class`
  - JSX: `onClick`, `tabIndex`, `readOnly`, `className`
- JSX can embed JavaScript expressions inside `{ }`:
  ```jsx
  const name = "Ali";
  <h1>Hello {name}</h1>
  ```
- JSX comments use `{/* comment */}`.

---
### Part 2
- **Conditional Rendering (`if / else`)**:
  ```jsx
  function App() {
    const isLoggedIn = true;

    if (isLoggedIn) {
      return <h1>Welcome</h1>;
    }

    return <h1>Please Login</h1>;
  }
  export default App;
  ```
- **Conditional Rendering (Ternary Operator)** for inline conditions:
  ```jsx
  {isLoggedIn ? <h1>Welcome</h1> : <h1>Please Login</h1>}
  ```
- **Logical AND (`&&`)** displays the JSX only if the condition is `true`:
  ```jsx
  {isTeacher && <p>Teacher Mode</p>}
  ```
- React Fragments can be written as `<>...</>` or `<React.Fragment>...</React.Fragment>`.
- **Rendering Lists**:
  ```jsx
  const fruits = ["apple", "mango", "banana"];
  return (
    <>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </>
  );
  ```
  - Each item in a list must have a unique `key` prop (prefer a unique ID over array `index` when items can be added, removed, or reordered).
