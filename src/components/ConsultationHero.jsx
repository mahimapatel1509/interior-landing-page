import React, { useContext } from "react";
import { ThemeContext } from "../context/themeContext";

export default function ConsultationHero() {
   const {  themeClasses } = useContext(ThemeContext);
  return (
    <section className={`w-full ${themeClasses} `}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center">
        
        {/* Left Image */}
        <div className="w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
            alt="Interior Design"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Content */}
        <div className="flex flex-col justify-center px-6 py-16 lg:px-20 text-center lg:text-left">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif text-gray-800 leading-relaxed">
            Think you can’t afford <br />
            beautiful interior design? <br />
            <span className="font-medium">Think again.</span>
          </h2>

          <button className="mt-8 w-fit mx-auto lg:mx-0 bg-[#d8c89a] text-black font-semibold tracking-wide px-8 py-4 rounded-full hover:bg-[#cdbb84] transition">
            SCHEDULE A CONSULTATION
          </button>
        </div>

      </div>
    </section>
  );
}
