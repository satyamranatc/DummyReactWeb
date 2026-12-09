import { NavLink } from "react-router-dom";

const NAV_LINKS = [
  { to: "/", label: "Landing" },
  { to: "/router-notes", label: "Router Basics" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-black/80 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 sm:px-10"
      >
        <NavLink
          to="/"
          className="text-sm font-semibold tracking-tight text-white transition hover:text-neutral-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none"
        >
          React &amp; Render
        </NavLink>

        <ul className="flex items-center gap-2">
          {NAV_LINKS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `inline-flex h-9 items-center rounded-full px-4 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none ${
                    isActive
                      ? "bg-white text-black"
                      : "text-neutral-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
