## Subscriptions in React

A **subscription** is a mechanism where a component registers a listener (a callback function) to automatically receive and react to continuous updates from an external data source, event stream, or state store.

### Example: Tracking Window Width with `useEffect`

Initialize state with `window.innerWidth`, register a `"resize"` listener inside `useEffect` to update state whenever the viewport changes, and return a cleanup function that removes the listener using the exact same arguments (`"resize"`, `handler`) to prevent memory leaks.

```jsx
import { useEffect, useState } from "react";

export default function ResizeExample() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);

    window.addEventListener("resize", handler);

    return () => {
      window.removeEventListener("resize", handler);
    };
  }, []);

  return <h2>Width: {width}px</h2>;
}
