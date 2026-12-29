

import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { ThemeContext } from "../context/themeContext";
import { AuthContext } from "../context/Authentication";
import { FaUser, FaHeart, FaShoppingCart } from "react-icons/fa";

export default function Menubar({ closeMenu }) {
  const { theme, setTheme } = useContext(ThemeContext);
  const { isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const isDark = theme === "dark";

  const linkStyle = ({ isActive }) => `
    flex items-center px-4 py-3 rounded-lg transition
    ${isActive
      ? "bg-orange-500 text-white"
      : isDark
        ? "text-gray-200 hover:bg-gray-800"
        : "text-gray-800 hover:bg-gray-100"
    }
  `;

  const handleNavigation = (path) => {
    navigate(path);
    closeMenu();
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/login");
  };

  return (
    <div
      className={`fixed inset-x-0 top-0 z-[60] h-screen overflow-y-auto shadow-2xl
      ${isDark ? "bg-gray-950 text-white" : "bg-white text-gray-900"}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-gray-500/20">
        <h2 className="text-xl font-bold tracking-wide">Interiors</h2>

        <button
          onClick={closeMenu}
          aria-label="Close menu"
          className="p-2 rounded-full hover:bg-gray-500/20 transition"
        >
          <IoClose size={28} />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex flex-col gap-2 p-6">

        <NavLink to="/" className={linkStyle} onClick={closeMenu}>
          Home
        </NavLink>

        <NavLink to="/gallery" className={linkStyle} onClick={closeMenu}>
          Gallery
        </NavLink>

        <NavLink to="/shop" className={linkStyle} onClick={closeMenu}>
          Shop
        </NavLink>

        <NavLink to="/blog" className={linkStyle} onClick={closeMenu}>
          Blog
        </NavLink>

        <div className="my-3 border-t border-gray-500/20" />

        <button
          onClick={() => handleNavigation(isAuthenticated ? "/" : "/login")}
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-500/10 text-left"
        >
          <FaUser size={18} />
          {isAuthenticated ? "My Account" : "Login"}
        </button>

        <button
          onClick={() => handleNavigation("/wishlistproducts")}
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-500/10 text-left"
        >
          <FaHeart size={18} />
          Wishlist
        </button>

        <button
          onClick={() => handleNavigation("/cartpage")}
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-500/10 text-left"
        >
          <FaShoppingCart size={18} />
          Shopping Cart
        </button>

        {/* Logout */}
        {isAuthenticated && (
          <button
            onClick={handleLogout}
            className="mt-3 w-full rounded-lg bg-red-500 hover:bg-red-600 text-white py-3 font-semibold transition"
          >
            Logout
          </button>
        )}

        {/* Theme Toggle */}
        <button
          onClick={() =>
            setTheme((prev) => prev === "light" ? "dark" : "light")
          }
          className="flex items-center gap-3 px-4 py-3 mt-2 rounded-lg hover:bg-gray-500/10"
        >
          {isDark ? <MdLightMode size={20} /> : <MdDarkMode size={20} />}
          {isDark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </div>
  );
}
