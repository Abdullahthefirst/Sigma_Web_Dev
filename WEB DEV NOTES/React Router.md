# Part 1:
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
# Part 2: 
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
- nested routes are typically for managing the server different responses
---
# Part 3:
### Dynamic Routes & `useParams`
- There is always one page and component template, and we render data based on that.
- The path `/users/:id` tells React Router that this portion is different from `/users` and accepts a dynamic `id`.
- In the `<Link>` tag, the `to` prop is passed as ``to={`/users/${user.id}`}``.
- Inside the component, use `import { useParams } from "react-router-dom";`—the `useParams()` function call returns an object containing the dynamic parameters passed in the URL.
- You don't have to pass entire data into the URL with `useParams`; you can pass only the necessary key, and then the component retrieves the matching item from the database.
- Arrays have a `.find()` method that takes a boolean-returning function.
- The component should also handle the case where an item is not found in the database.
- The `path="*"` route handles all paths that do not match any specific route.

### Query Parameters & `useSearchParams`
- In a URL, `?` means optional query parameters follow after it.
- Calling `useSearchParams()` returns an array containing the `searchParams` state and the `setSearchParams` setter function.
- `const searchText = searchParams.get("q") || "";` gets the optional query parameter named `q`.
- `const category = searchParams.get("category") || "all";` gets the optional query parameter named `category`.
- You have to run a `.filter()` function on the array of items based on the query for searching.
- Writing a variable `var` inside an object literal (shorthand property) puts the value of `var` under the key `var`.
- The `setSearchParams` setter is used in `<input>` tags for filtering via `onChange`.
