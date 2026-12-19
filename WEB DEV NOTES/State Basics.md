- We use React's `useState` hook to manage dynamic data so React updates the Virtual DOM and re-renders the real DOM when data changes.
- Import it: `import { useState } from "react";`
- Declare state: `const [count, setCount] = useState(0);`
  - `count` is the state variable initialized to `0`, and `setCount` is the setter function used to update it.
- Update state on click: `onClick={() => setCount(count + 1)}`
- `useState` ensures that calling the setter function triggers a Virtual DOM diff and updates the real DOM accordingly.
- By convention, camelCase is used for the setter name (e.g., `count` → `setCount`).
- `onChange` takes a function that receives the event object `e`, where `e.target.value` gives the current value of an `<input>` element.
- `onChange` fires immediately on input changes without needing a form submit.
- Basic counter implementation:
  ```jsx
  import { useState } from "react";

  function Counter() {
    const [count, setCount] = useState(0);

    return (
      <>
        <h2>{count}</h2>
        <button onClick={() => setCount(count + 1)}>+</button>
        <button onClick={() => setCount(count - 1)}>-</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </>
    );
  }

  export default Counter;
  ```
