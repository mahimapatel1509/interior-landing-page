import React, { useContext, useEffect, useState } from "react";
import { CiMenuBurger } from "react-icons/ci";
import { MdLightMode, MdDarkMode } from "react-icons/md";
import { NavLink, useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/themeContext";
import { FaHeart } from "react-icons/fa";
import { WishlistContext } from "../context/WishlistContext";
import { FaShoppingCart } from "react-icons/fa";
import { FaUser } from "react-icons/fa";

export default function Navbar({ toggleMenu }) {
  const { theme, setTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Navigation link styles
  const navLinkStyle = ({ isActive }) => `
    relative transition duration-300

    ${theme === "light" ? "text-white" : "text-black"}

    after:absolute
    after:left-0
    after:-bottom-1
    after:h-[2px]
    after:transition-all
    after:duration-300

    ${
      isActive
        ? "after:w-full after:bg-orange-400"
        : "after:w-0 hover:after:w-full hover:after:bg-orange-300"
    }
  `;

  return (
    <nav
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-300

        ${theme === "light" ? "text-white" : "text-black"}

        ${
          scrolled
            ? theme === "light"
              ? "bg-black/80 backdrop-blur-md shadow-md"
              : "bg-white/90 backdrop-blur-md shadow-md"
            : theme === "light"
              ? "bg-black/20 backdrop-blur-lg"
              : "bg-white/20 backdrop-blur-lg"
        }
      `}
    >
      {/* Navbar Container */}
      <div
        className="
          max-w-7xl mx-auto
          px-6 py-4
          flex items-center justify-between
        "
      >
        {/* Logo */}
        <h1 className="text-xl font-semibold tracking-wide">Interiors</h1>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10 text-sm tracking-wide">
          <NavLink to="/" className={navLinkStyle}>
            Home
          </NavLink>

          <NavLink to="/gallery" className={navLinkStyle}>
            Gallery
          </NavLink>

          <NavLink to="/shop" className={navLinkStyle}>
            Shop
          </NavLink>

          <NavLink to="/blog" className={navLinkStyle}>
            Blog
          </NavLink>

          {/* signup */}
          <button onClick={() => navigate("/signup")}>
            <FaUser size={20} />
          </button>

          {/* wishlist */}

          <button onClick={() => navigate("/wishlistproducts")}>
            <FaHeart size={20} />
          </button>

          {/* cart btn */}
          <button onClick={() => navigate("/cartpage")}>
            <FaShoppingCart size={20} />
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={() => {
              setTheme((prevTheme) =>
                prevTheme === "light" ? "dark" : "light",
              );
            }}
            className={`
              p-2 rounded-full
              transition duration-300

              ${theme === "light" ? "hover:bg-white/20" : "hover:bg-black/10"}
            `}
          >
            {theme === "light" ? (
              <MdDarkMode size={20} />
            ) : (
              <MdLightMode size={20} />
            )}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={toggleMenu} className="md:hidden text-2xl">
          <CiMenuBurger />
        </button>
      </div>
    </nav>
  );
}
