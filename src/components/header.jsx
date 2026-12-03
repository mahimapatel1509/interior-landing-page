import React, { useContext } from "react";
import Main from "./main";
import { ThemeContext } from "../context/themeContext";


export default function Header() {
   const { themeClasses } = useContext(ThemeContext);
  return (
    <div
      className={`relative w-full h-screen bg-cover bg-center ${themeClasses }
        bg-[url(https://images.unsplash.com/photo-1618220179428-22790b461013?w=1400)]` }
    
      
    >
      {/* optional dark overlay */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>

      <div className="relative z-10 pt-28">
        <Main />
      </div>
    </div>
  );
}


