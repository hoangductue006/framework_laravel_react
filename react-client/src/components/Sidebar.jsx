function Sidebar() {
  return (
    <aside
      className="
            w-64
            min-h-screen
            bg-slate-900
            text-white
            p-5
        "
    >
      <h1
        className="
                text-2xl
                font-bold
                mb-8
            "
      >
        Admin Panel
      </h1>

      <ul className="space-y-4">
        <li className="hover:text-blue-400">🏠 Dashboard</li>

        <li className="hover:text-blue-400">📦 Products</li>

        <li className="hover:text-blue-400">👤 Profile</li>
      </ul>
    </aside>
  );
}

export default Sidebar;
