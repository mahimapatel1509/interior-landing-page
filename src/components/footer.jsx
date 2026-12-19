
import React from "react";
import { NavLink } from "react-router-dom";

export default function Footer() {
  const links = [
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
    { name: "Shop", path: "/shop" },
    { name: "Blog", path: "/blog" },
    { name: "Cart", path: "/cart" },
    { name: "Wishlist", path: "/wishlist" },
  ];

  return (
    <footer className="w-full bg-black text-white ">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col sm:flex-row justify-between gap-8">

        <div>
          <h2 className="text-xl font-semibold mb-3">
            Interior Design
          </h2>
          <p className="text-sm text-gray-400 max-w-xs">
            Discover beautiful furniture and create spaces
            that feel like home.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold  mb-4 tracking-wider">
            QUICK LINKS
          </h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className="hover:text-white transition-colors"
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>

      </div>

      <div className="border-t border-gray-800 py-5 text-center">
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} Interior Design. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
