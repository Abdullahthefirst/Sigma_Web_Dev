### `useEffect` & Side Effects
- React's main job is rendering UI. Other tasks outside rendering are called **side effects**.
- Common side effects in React:
  - Fetching data from an API
  - Timers (`setTimeout`, `setInterval`)
  - Reading/writing `localStorage`
  - Updating the DOM manually (e.g., `document.title`)
- Basic structure:
  ```jsx
  useEffect(() => {
    // side effect code

    return () => {
      // optional cleanup function (runs on unmount or before re-running the effect)
    };
  }, []); // dependency array
  ```

### Dependency Array & Cleanup
- **Empty array `[]`:** Runs the effect **once** when the component mounts.
- **With dependencies `[a, b]`:** Re-runs the effewct whenever any listed state/prop changes.
- **No dependency array:** Runs after **every** render (which causes an **infinite loop** if the effect updates state inside it).
- **Unmounting:** Happens when a parent stops rendering a child component (e.g., due to conditional rendering).
- **Cleanup function:** If `useEffect` starts an interval (`setInterval`), WebSocket, or event listener, return a cleanup function (e.g., `clearInterval`, `removeEventListener`) so it doesn't keep running in memory after the component unmounts (memory leak).
- Basic `fetch()` calls typically don't require a cleanup function (unless you want to abort an in-flight request).

### Example 1: Updating `document.title`
```jsx
import { useState, useEffect } from "react";

export default function TitleCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </>
  );
}
```

### Example 2: Fetching Data with `fetch()`
```jsx
import { useState, useEffect } from "react";

export default function UsersList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```
