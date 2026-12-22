import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkStyle = ({ isActive }) =>
    `px-4 py-2 rounded ${
      isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-200"
    }`;

  return (
    <nav className="flex gap-3 p-4 bg-white border-b shadow-sm">
      <NavLink to="/" className={linkStyle}>
        Home
      </NavLink>
      <NavLink to="/about" className={linkStyle}>
        About
      </NavLink>
      <NavLink to="/contact" className={linkStyle}>
        Contact
      </NavLink>
      <NavLink to="/users" className={linkStyle}>
        Users
      </NavLink>
      <NavLink to="/products" className={linkStyle}>
        Products
      </NavLink>
      <NavLink to="/dashboard" className={linkStyle}>
        Dashboard
      </NavLink>
      <NavLink to="/login" className={linkStyle}>
        Login
      </NavLink>
    </nav>
  );
}
