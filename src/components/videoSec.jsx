import React from "react";
import  { useContext } from "react";
import { ThemeContext } from "../context/themeContext";

export default function VideoSec() {
   const { theme, setTheme, themeClasses } = useContext(ThemeContext);
  return (
    <section className={ `${themeClasses} w-full px-4 sm:px-6 lg:px-8 py-12`}>
      
      {/* Text Section */}
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">
          How it Works: Our Easy Process
        </h1>
        <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg font-light">
          Choose from unique design concepts from multiple accomplished online interior designers
        </p>
      </div>

      {/* Video Section */}
      <div className="mt-8 sm:mt-10 aspect-video w-full max-w-4xl mx-auto">
        <iframe
          className="w-full h-full rounded-lg"
          src="https://www.youtube.com/embed/L0PSxBh31NI"
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

    </section>
  );
}

