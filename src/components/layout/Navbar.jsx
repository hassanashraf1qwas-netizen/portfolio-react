import Container from "./Container";
import { Moon, Sun, Menu, X } from "lucide-react";
import useTheme from "../../hooks/useTheme";
import { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  const [openMenu, setOpenMenu] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/5 border-b border-white/10">

      <Container>

        <nav className="h-[80px] flex items-center justify-between">

          {/* LOGO */}
          <h1 className="text-2xl font-bold tracking-wide">
            Hassan
          </h1>

          {/* DESKTOP LINKS */}
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">

            {links.map((link) => (

              <li key={link.path}>

                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    isActive
                      ? "text-cyan-400"
                      : "hover:text-cyan-400 transition"
                  }
                >
                  {link.name}
                </NavLink>

              </li>

            ))}

          </ul>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4">

            {/* THEME */}
            <button
              onClick={toggleTheme}
              className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-cyan-400 hover:rotate-180 transition duration-500"
            >
              {theme === "dark"
                ? <Sun size={18}/>
                : <Moon size={18}/>
              }
            </button>

            {/* RESUME */}
            <button className="hidden md:block px-5 py-2 rounded-full bg-cyan-500 hover:bg-cyan-400 transition font-semibold">

              Resume

            </button>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setOpenMenu(true)}
              className="md:hidden"
            >
              <Menu />
            </button>

          </div>

        </nav>

      </Container>

      {/* MOBILE MENU */}

      <div
        className={`fixed top-0 ${
          openMenu
            ? "right-0"
            : "-right-full"
        } w-[300px] h-screen bg-[#111827] border-l border-white/10 z-[999] transition-all duration-500 p-8`}
      >

        <button
          onClick={() => setOpenMenu(false)}
          className="absolute top-6 right-6"
        >
          <X />
        </button>

        <ul className="flex flex-col gap-8 mt-20 text-xl">

          {links.map((link) => (

            <li key={link.path}>

              <NavLink
                to={link.path}
                onClick={() => setOpenMenu(false)}
                className="hover:text-cyan-400 transition"
              >
                {link.name}
              </NavLink>

            </li>

          ))}

        </ul>

      </div>

    </header>
  );
};

export default Navbar;