# React Routing (SPA)

- **Why:** React is a Single Page Application (SPA). Routing lets you switch "pages" and update the URL instantly via JavaScript—without reloading the whole HTML page from the server.
- **Install:** `npm i react-router-dom`
- **Setup (`main.jsx`):**
  - Import: `import { BrowserRouter } from "react-router-dom";`
  - Wrap `<App />` inside `<BrowserRouter>`:
    ```jsx
    <StrictMode>
      <BrowserRouter>
        <App/>
      </BrowserRouter>
    </StrictMode>
    ```
- **Usage (`App.jsx`):**
  - Import: `import { Routes, Route, Link } from "react-router-dom";`
  - Create page components in a `pages/` folder (`Home`, `About`, `Contact`).
  - Use `<Link to="/path">` instead of `<a>` to prevent page reloads.
  - Wrap `<Route>` tags inside `<Routes>` (this is where the matched page renders):
    ```jsx
    <nav className="bg-blue-600 text-white p-4 flex gap-4">
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
    </nav>

    <div className="p-6">
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
      </Routes>
    </div>
    ```
- **Key Rules:**
  - Each `<Route>` is self-closing and takes `path` and `element={<Component />}`.
  - Include at least one `<Route path="/" ... />` for the home page.
