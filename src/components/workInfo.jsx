import React, { useContext, useState } from "react";
import { LuSofa, LuMove3D } from "react-icons/lu";
import { HiOutlineLightBulb } from "react-icons/hi";
import { FiPhoneCall } from "react-icons/fi";
import { IoColorPaletteOutline } from "react-icons/io5";
import IconSlider from "./iconSlider";
import { ThemeContext } from "../context/themeContext";


export default function WorkInfo() {
   const { theme, setTheme, themeClasses } = useContext(ThemeContext);
  const [showSlider,setShowSlider] = useState(false)
  return (
    <>
    <section className={`w-full px-4 sm:px-6 lg:px-8 py-12  ${themeClasses}`}>
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">
          Work Online With The Finest Interior Designers
        </h1>
        <p className="mt-4 text-sm sm:text-base lg:text-lg font-light">
          Get award-winning personalized online interior design help
        </p>
      </div>

      {/* Icons Grid */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto" onClick={()=>{setShowSlider(!showSlider)}}>
        <div className="flex flex-col items-center text-center gap-3 ">
          <LuSofa className="text-4xl text-gray-700 transition-all duration-300 ease-in-out hover:text-black hover:scale-110" />
          <p className="text-sm font-light ">
            Up to 45% off at 350+ furniture stores
          </p>
        </div>

        <div className="flex flex-col items-center text-center gap-3">
          <HiOutlineLightBulb className="text-4xl text-gray-700 transition-all duration-300 ease-in-out hover:text-black hover:scale-110" />
          <p className="text-sm font-light">
            Concepts from multiple top designers
          </p>
        </div>

        <div className="flex flex-col items-center text-center gap-3">
          <FiPhoneCall  className="text-4xl text-gray-700 transition-all duration-300 ease-in-out hover:text-black hover:scale-110" />
          <p className="text-sm font-light">
            One-on-one interior design consultation
          </p>
        </div>

        <div className="flex flex-col items-center text-center gap-3">
          <IoColorPaletteOutline  className="text-4xl text-gray-700 transition-all duration-300 ease-in-out hover:text-black hover:scale-110" />
          <p className="text-sm font-light">3D model of your space</p>
        </div>

        <div className="flex flex-col items-center text-center gap-3">
          <LuMove3D  className="text-4xl text-gray-700 transition-all duration-300 ease-in-out hover:text-black hover:scale-110" />
          <p className="text-sm font-light">Color palette & floor plan</p>
        </div>
      </div>
    </section>
       {showSlider ? <IconSlider /> : "" } 
    </>
  );
}
