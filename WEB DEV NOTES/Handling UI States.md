- When fetching data from an API, always show the user what state the UI is in:
  - **Loading** (waiting for data)
  - **Error** (fetch failed)
  - **Empty** (no data received)
  - **Success** (data loaded)
- Use **`useEffect()`** to run side effects like API calls when a component mounts:
  ```jsx
  import { useState, useEffect } from "react";

  function App() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [data, setData] = useState([]);

    useEffect(() => {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 2000);

      return () => clearTimeout(timer); // cleanup on unmount
    }, []); // [] means run once when the component mounts

    // Early return for error state
    if (error) return <p>Error: {error}</p>;

    return (
      <>
        {loading ? (
          <p>Loading...</p>
        ) : data.length === 0 ? (
          <p>No data received</p>
        ) : (
          data.map((item) => <p key={item.id}>{item.name}</p>)
        )}
      </>
    );
  }
  ```

### Conditional Rendering & Keys Summary
- **Early `if` return:** Useful for handling `if (error) return ...` or `if (loading) return ...` before the main JSX.
- **Ternary operator (`? :`) inside `{ }`:** Useful for inline conditions like `{loading ? <Loading /> : <Content />}`.
- **Empty state check:** For array responses, check `data.length === 0` to show a fallback message instead of a blank screen.
- **List `key` prop:** Prefer a unique `id` or unique item value (e.g., `key={item.id}` or `key={fruit}`) rather than the array index.