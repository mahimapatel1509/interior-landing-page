import React, { useContext } from "react";
import { ThemeContext } from "../context/themeContext";

export default function FeaturedLogos() {
   const {  themeClasses } = useContext(ThemeContext);
  const logos = [
    {
      name: "Architectural Digest",
      src: "https://cdn.decorilla.com/s3cdn/static/img/asseen/AD_Architectural_Digest_Logo-2.png",
    },
    {
      name: "The New York Times",
      src: "https://cdn.decorilla.com/s3cdn/static/img/asseen/nyt-logo-379x64.png",
    },
    {
      name: "Dwell",
      src: "https://cdn.decorilla.com/s3cdn/static/img/asseen/dwell-logo.png",
    },
    {
      name: "New York Magazine",
      src: "https://cdn.decorilla.com/s3cdn/static/img/asseen/new-york-magazine-logo.png",
    },
    {
      name: "HGTV",
      src: "https://cdn.decorilla.com/s3cdn/static/img/asseen/hgtv-logo.png",
    },
    {
      name: "The Wall Street Journal",
      src: "https://cdn.decorilla.com/s3cdn/static/img/asseen/the-wall-street-journal-logo.png",
    },
  ];

  return (
    <section className={`w-full py-20 ${themeClasses} `}>
      <div className="max-w-7xl mx-auto px-4 text-center">
        
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-serif mb-12">
          Featured & Trusted By
        </h2>

        {/* Logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 items-center gap-10">
          {logos.map((logo, index) => (
            <img
              key={index}
              src={logo.src}
              alt={logo.name}
              className="mx-auto h-8 sm:h-10 md:h-12 object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition"
            />
          ))}
        </div>

      </div>
    </section>
  );
}
