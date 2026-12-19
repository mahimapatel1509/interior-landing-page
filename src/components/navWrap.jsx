
import React, { useState } from "react";
import Menubar from "./menubar";
import Navbar from "./navbar";

export default function NavWrap() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <Navbar toggleMenu={toggleMenu} />

      {menuOpen && (
        <Menubar
          closeMenu={closeMenu}
          className="fixed left-1/2 -translate-x-1/2 flex-col gap-6 md:hidden z-50 transition-all duration-300 ease-in-out"
        />
      )}
    </>
  );
}

