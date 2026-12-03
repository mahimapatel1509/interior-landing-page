
import React from 'react'
import { MdLightMode } from 'react-icons/md'

export default function Menubar({className}) {
  return (
    <>
      <div className={`menubar flex sm:hidden ps-8  bg-white flex-col w-full p-5 gap-4 ${className}`}>
         <a className='hover:underline ' href="">Home</a>
         <a className='hover:underline ' href="">Gallery</a>
            <a className='hover:underline' href="">Shop</a>
            <a className='hover:underline' href="">Blog</a>
            <a className='pt-1.5' href=""><MdLightMode className=' '/></a>
      </div>
    </>
  )
}
