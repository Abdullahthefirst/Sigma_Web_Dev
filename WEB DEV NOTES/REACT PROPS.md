- **Props** stands for *properties* — they are arguments passed to a component as attributes when calling it.
- Props are used to pass data from one component to another: **Parent → Child**.
- React follows **one-way data flow** (top-down).
- How a prop is used:
  ```jsx
  function Student(props) {
    return <h2>Name: {props.anyKey}, {props.key2}</h2>;
  }
  export default Student;
  ```
  And called as:
  ```jsx
  import Student from "./components/Student.jsx";

  <Student anyKey="Ali" key2={12} />
  ```
- `props` is an object whose keys come from the attributes passed in the component call (==numbers, booleans, and JS expressions must be wrapped in `{}`==).
- Multiple prop attributes are space-separated in the JSX call.
- Props can hold any data type: string, number, boolean, array, object, function, or JSX.
- **Destructuring props** in the parameter list (`function Student({ key1, key2, key3 })`) avoids repeating `props.` everywhere.
- Props can be given default values in the component definition (e.g., `function Student({ name = "Guest" })`).
- Props are **read-only** — a child component must not modify them directly.
- If data needs to change over time, use **state** (`useState`).

---
### Part 2
- By default, React automatically provides a special prop called **`children`**.
- In React, the **parent** is the outer component that renders another component and passes data to it, while the **child** is the nested component that receives and uses that data via props.
- The `children` prop receives whatever JSX or content is placed between the component's opening and closing tags:
  ```jsx
  <Card>
    <h2>Hello from the main file</h2>
  </Card>
  ```
  - Inside `Card({ key2, children })`, `children` automatically refers to the content inside `<Card>...</Card>`.
- **Prop Drilling** is passing the same prop through multiple intermediate components just to reach a deeply nested component (e.g., `Parent → Child → Grandchild`).
- Prop drilling can be avoided using **Context API** or state management libraries like **Redux**.
