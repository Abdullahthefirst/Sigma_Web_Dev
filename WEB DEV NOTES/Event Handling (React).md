- **Events:** Actions triggered by the user (e.g., `onClick`, `onDoubleClick`, `onSubmit`, mouse events) that React responds to.
    
- **Function reference, not call:** `onClick` expects a function reference inside `{}`—not an immediate call.
    
    ```
    function handleClick() {
      console.log("clicked");
    }
    
    <button onClick={handleClick}>Click</button>
    ```
    
- **Why no `onClick={func()}`:** Calling it inside JSX runs it immediately during render/page load (and passes its return value to `onClick`).
    
- **Defining handlers:** Can be named function reference,  arrow functions, or component methods.
    
    ```
    <button onClick={() => console.log("clicked")}>Click</button>
    ```
    
- **Passing arguments:** Wrap the call in an arrow function so it only runs on the event:
    
    ```
    <button onClick={() => deleteItem(id)}>Delete</button>
    ```
    
- **SyntheticEvent:** React wraps native browser events in a cross-browser `SyntheticEvent`. Even with `onClick={handleChange}`, React passes `event` as the first argument to `handleChange(event)`.
    
- **Common input fields:** `event.target.name` (identifies which field changed) and `event.target.value` (current input value).
    
    ```
    function handleChange(event) {
      const { name, value } = event.target;
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    ```