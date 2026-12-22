import { NavLink, Outlet } from "react-router-dom";

export default function Dashboard() {
  const tabStyle = ({ isActive }) =>
    `px-3 py-1 rounded ${
      isActive ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"
    }`;

  return (
    <div className="p-6 bg-white border rounded-lg shadow-sm space-y-4">
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>

      {/* Shared sub-navigation stays mounted */}
      <div className="flex gap-3 border-b pb-3">
        <NavLink to="users" className={tabStyle}>
          Users
        </NavLink>
        <NavLink to="settings" className={tabStyle}>
          Settings
        </NavLink>
      </div>

      {/* Child route (<Users /> or <Settings />) renders here */}
      <Outlet />
    </div>
  );
}
