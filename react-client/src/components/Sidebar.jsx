import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-5">
      <h1 className="text-2xl font-bold mb-8">Admin Panel</h1>

      <nav className="space-y-2">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `block px-4 py-3 rounded-lg transition ${
              isActive ? "bg-blue-600 text-white" : "hover:bg-slate-800"
            }`
          }
        >
          🏠 Dashboard
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) =>
            `block px-4 py-3 rounded-lg transition ${
              isActive ? "bg-blue-600 text-white" : "hover:bg-slate-800"
            }`
          }
        >
          📦 Products
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `block px-4 py-3 rounded-lg transition ${
              isActive ? "bg-blue-600 text-white" : "hover:bg-slate-800"
            }`
          }
        >
          👤 Profile
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
