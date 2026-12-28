import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import NavText from "./NavText";

const navItems = [
  { to: "/", title: "Home", end: true },
  { to: "/about", title: "About" },
  { to: "/education", title: "Education" },
  { to: "/experience", title: "Experience" },
  { to: "/project", title: "Projects" },
  { to: "/skills", title: "Skills" },
  { to: "/contact", title: "Contact" },
];

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="modern-navbar sticky top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className="navbar-logo no-underline"
          >
            Subramanya K S
          </NavLink>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-cyan-400/10 border border-white/10 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="nav-link"
              >
                <NavText title={item.title} />
              </NavLink>
            ))}
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="lg:hidden mt-3 pt-3 pb-2 border-t border-white/10 flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className="nav-link w-full"
              >
                <NavText title={item.title} />
              </NavLink>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
