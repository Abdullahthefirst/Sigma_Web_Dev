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
- **Conditional rendering** of JSX is done using logical AND:
  ```jsx
  {submitted && (
    <div>...</div>
  )}
  ```
- Store all form fields in a single **object state** and use one shared `handleChange` handler:
  ```jsx
  const [form, setForm] = useState({ name: "", role: "student", agree: false });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      // Brackets [name] are JS computed property syntax: uses the string inside `name` as the key
      [name]: type === "checkbox" ? checked : value,
    });
  };
  ```
- Every `<input>` / `<select>` must have a `name` attribute matching its key in the `form` state object (e.g., `name="name"`, `name="role"`, `name="agree"`).