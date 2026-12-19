- A **Component** is a reusable piece of UI code that helps with maintainability.
- Example: create a component in `src/components/Header.jsx`:
  ```jsx
  function Header() {
    return <h2>Welcome</h2>;
  }

  export default Header;
  ```
- To use it inside `src/App.jsx` or `src/main.jsx`, import it using a relative path from the current file:
  ```jsx
  import Header from "./components/Header.jsx";
  ```
  Then render it as `<Header />`. (Use `./` for the current folder and `../` to go one folder up.)
- In React, component names must use **PascalCase** (e.g., `Header`), because lowercase/camelCase tags (e.g., `header`) are treated by React/JSX as standard HTML elements.
