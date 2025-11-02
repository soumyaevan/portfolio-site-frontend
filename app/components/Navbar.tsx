import { NavLink } from "react-router";
import { FaLaptopCode, FaTimes, FaBars } from "react-icons/fa";
import { useState } from "react";
const Navbar = () => {
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const base = "transition hover:text-blue-400";
  const active = "text-blue-400 font-semibold";
  return (
    <nav
      className="bg-gray-800 border-b border-gray-700
        shadow-md sticky top-0 z-50"
    >
      <div
        className="max-w-6xl mx-auto px-6 py-4 flex justify-between
        items-center"
      >
        <NavLink
          to="/"
          className="flex items-center gap-2 text-lg font-bold text-blue-300"
        >
          <FaLaptopCode className="text-blue-400 text-xl" />
          <span>My Portfolio</span>
        </NavLink>
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-4 text-sm text-gray-300">
          <NavLink
            className={({ isActive }) => (isActive ? active : base)}
            to="/"
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? active : base)}
            to="/projects"
          >
            Projects
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? active : base)}
            to="/blog"
          >
            Blog
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? active : base)}
            to="/about"
          >
            About
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? active : base)}
            to="/contact"
          >
            Contact
          </NavLink>
        </div>
        <div className="md:hidden flex items-center gap-4">
          <button
            className="text-blue-400 text-xl cursor-pointer"
            onClick={() => setOpenMobileMenu(!openMobileMenu)}
            title="Menu"
          >
            {openMobileMenu ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
      {/* Mobile Nav */}
      {openMobileMenu && (
        <div
          className="md:hidden bg-gray-800 border-t border-gray-700 px-6 py-4
            space-x-4 space-y-2 text-center"
        >
          <NavLink
            className={({ isActive }) => (isActive ? active : base)}
            to="/"
            onClick={() => setOpenMobileMenu(false)}
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? active : base)}
            to="/projects"
            onClick={() => setOpenMobileMenu(false)}
          >
            Projects
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? active : base)}
            to="/blog"
            onClick={() => setOpenMobileMenu(false)}
          >
            Blog
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? active : base)}
            to="/about"
            onClick={() => setOpenMobileMenu(false)}
          >
            About
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? active : base)}
            to="/contact"
            onClick={() => setOpenMobileMenu(false)}
          >
            Contact
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
