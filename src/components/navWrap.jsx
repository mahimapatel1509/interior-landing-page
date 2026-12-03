import React from 'react';
import  { useState } from 'react'
import Menubar from './menubar';
import Navbar from './navbar';

export default function NavWrap() {
     const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <Navbar toggleMenu={() => setMenuOpen((prev) => !prev)}/>
 {menuOpen && (
          <Menubar className="fixed left-1/2 -translate-x-1/2 flex-col gap-6 md:hidden z-50 transition-all duration-300 ease-in-out"  />
        )}
    </>
  )
}
