- **Why:** React is a Single Page Application (SPA). Routing lets you switch "pages" and update the URL instantly via JavaScript—without reloading the whole HTML page from the server.
- **Install:** `npm i react-router-dom`
- **Setup (`main.jsx`):**
  - Import: `import { BrowserRouter } from "react-router-dom";`
  - Wrap `<App />` inside `<BrowserRouter>`:
    ```jsx
    <StrictMode>
      <BrowserRouter>
        <App />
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
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
    ```
- **Key Rules:**
  - Each `<Route>` is self-closing (unless it wraps nested routes) and takes `path` and `element={<Component />}`.
  - Include a `<Route path="/" ... />` for the home page.

---

### `Link` vs `NavLink`
- **`<Link>`:** Navigates to a path without reloading the page (replaces `<a>`).
- **`<NavLink>`:** Works like `<Link>`, but also knows whether its route is currently active.
  - When you pass a function to `className`, React Router passes `{ isActive }`, making conditional active styling easy:
    ```jsx
    import { NavLink } from "react-router-dom";

    export default function Navbar() {
      const linkStyle = ({ isActive }) =>
        `px-4 py-2 rounded ${
          isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-200"
        }`;

      return (
        <nav className="flex gap-3 p-4 bg-gray-100">
          <NavLink to="/" className={linkStyle}>Home</NavLink>
          <NavLink to="/about" className={linkStyle}>About</NavLink>
          <NavLink to="/dashboard" className={linkStyle}>Dashboard</NavLink>
        </nav>
      );
    }
    ```

### `useNavigate` (Programmatic Navigation)
- Call `useNavigate()` to get a `navigate` function, then call `navigate("/path")` inside event handlers (such as button clicks or after form submission):
  ```jsx
  import { useNavigate } from "react-router-dom";

  export default function Login() {
    const navigate = useNavigate();

    function handleLogin() {
      navigate("/dashboard");
    }

    return <button onClick={handleLogin}>Login</button>;
  }
  ```

### Nested Routes & `<Outlet />`
- **Nested routes** map URL segments to a component hierarchy so shared UI (like a sidebar, tabs, or layout) stays mounted while child pages swap in and out.
- Child `<Route>` paths are relative (no leading `/`), so `"users"` under `"/dashboard"` matches `/dashboard/users`:
  ```jsx
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/dashboard" element={<Dashboard />}>
      <Route path="users" element={<Users />} />
      <Route path="settings" element={<Settings />} />
    </Route>
  </Routes>
  ```
- Place **`<Outlet />`** inside the parent component (`Dashboard.jsx`) as the placeholder where the matched child route (`<Users />` or `<Settings />`) will render:
  ```jsx
  import { Link, Outlet } from "react-router-dom";

  export default function Dashboard() {
    return (
      <div>
        <h1>Dashboard</h1>
        <nav>
          <Link to="users">Users</Link>
          <Link to="settings">Settings</Link>
        </nav>
        <Outlet />
      </div>
    );
  }
  ```
- In the parent containing the multiple navlinks, the self closing `<Outlet/>` tag where placed, does the rendering of child routes as specified in the parent App.jsx nested routes