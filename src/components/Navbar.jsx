import { NavLink } from "react-router-dom";

export default function Navbar() {
  const menu = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-gray-900 shadow-md sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-blue-400">MyPortfolio</h1>
      <ul className="flex gap-6 text-lg">
        {menu.map((item) => (
          <li key={item.name}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `hover:text-blue-400 ${
                  isActive ? "text-blue-400 font-semibold" : ""
                }`
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
