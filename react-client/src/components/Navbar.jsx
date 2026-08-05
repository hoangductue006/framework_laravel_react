function Navbar() {
  return (
    <nav
      className="
            h-16
            bg-white
            shadow
            flex
            items-center
            justify-between
            px-6
        "
    >
      <h2 className="font-bold">Laravel React Store</h2>

      <button
        className="
                bg-red-500
                text-white
                px-4
                py-2
                rounded
            "
      >
        Logout
      </button>
    </nav>
  );
}

export default Navbar;
