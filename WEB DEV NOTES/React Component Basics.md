- Component is the reusable piece of code -> Helps in maintainability.
- Create a component in Header .jsx
  ```jsx
  function Header() {

return <h2>Welcome</h2>

}

export default Header;
  ```
  - To include you do `import Header from "../components/Header.jsx"`
    and then you can simply use it by `<Header/>`
  - In react, you have to make component name in Pacal case, because camel case makes Rect think it as HTML element
  - 