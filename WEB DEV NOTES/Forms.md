### **Forms & Controlled Components in React**

- In plain HTML, the DOM stores form input values; in React, form data is stored and managed in **State** (`useState`).
- **Controlled Component (Controlled Input):** An input element whose value is controlled by React state (`value={state}` + `onChange`).
- State declarations and event handler functions are defined **above** the `return` statement, not inside it.
- Instead of writing `export default App;` at the bottom, you can export directly in the function declaration:

```jsx
export default function App() { ... } 
```
### **Handling Input, Checkbox, Select, and Submit**

- **`<input>` (`onChange`):** Takes a handler function, and React passes the event object `e` automatically (`e.target.value` holds the input value).
- **Checkbox (`type="checkbox"`):** Uses the `checked` attribute with a boolean state value (e.g., `checked={isChecked}` and `e.target.checked` in `onChange`).
- **`<select>`:** Wraps `<option>` tags and uses `value` + `onChange` to track the selected option.
- **`<form>` (`onSubmit`):** Takes a submit handler function. Call `e.preventDefault()` inside it to stop the browser from reloading the page and wiping out state:

```jsx
function handleSubmit(e) {

  e.preventDefault();
}
```
---
## Part 2:
- conditional HTML showing is done by 
  `{submitted && (HTML)}`
- store all form data in object state, create a basic handler function 
  ```jsx
  const handleChange = (e) =>{
	  const {name, target} = e.target;
	  setForm({
		  ...Form,
		  [name]:value //brackets around name tell JSX to make the value inside name as the key
	  });
  }
  ```
- now input tag has to be given a name attribute
- 