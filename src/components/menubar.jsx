
import React from 'react'
import { NavLink } from "react-router-dom";
import { MdLightMode } from 'react-icons/md'

export default function Menubar({className}) {
  return (
    <>
      <div className={`menubar flex sm:hidden ps-8  bg-white flex-col w-full p-5 gap-4 ${className}`}>
         <NavLink className='hover:underline ' to="/">
            Home
         </NavLink>
         <NavLink className='hover:underline ' to="/gallery">
            Gallery
         </NavLink>
            <NavLink className='hover:underline' to="/shop">
               Shop
            </NavLink>
            <NavLink className='hover:underline' to="/blog">
               Blog
            </NavLink>
            <NavLink className='pt-1.5' to="/theme">
               <MdLightMode className=' '/>
            </NavLink>
      </div>
    </>
  )
}
