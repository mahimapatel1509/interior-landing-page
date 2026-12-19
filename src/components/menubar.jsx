
import React from 'react'
import { NavLink } from "react-router-dom";
import { MdLightMode } from 'react-icons/md'

export default function Menubar({ closeMenu, className }) {
  return (
    <>
      <div className={`menubar flex sm:hidden ps-8  bg-white flex-col w-full p-5 gap-4 ${className}`}>
         <NavLink className='hover:underline ' to="/"  onClick={closeMenu}>
            Home
         </NavLink>
         <NavLink className='hover:underline ' to="/gallery"  onClick={closeMenu}>
            Gallery
         </NavLink>
            <NavLink className='hover:underline' to="/shop"  onClick={closeMenu}>
               Shop
            </NavLink>
            <NavLink className='hover:underline' to="/blog"  onClick={closeMenu}>
               Blog
            </NavLink>
            <NavLink className='pt-1.5' to="/theme"  onClick={closeMenu}>
               <MdLightMode className=' '/>
            </NavLink>
      </div>
    </>
  )
}
