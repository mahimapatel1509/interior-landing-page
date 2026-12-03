import React, { useContext, useState } from "react";

import { FaGreaterThan, FaLessThan } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/themeContext";

export default function ClientRequirement() {
  const { theme, themeClasses } = useContext(ThemeContext);
  const navigate = useNavigate();
  const caseStudies = [
    {
      id: 1,
      challenge:
        "We are drawn to a modern-contemporary style but weren’t sure how to achieve a seamless look throughout the entire home.",
      result:
        "This whole process was so helpful! Everything from start to finish was better than we could have imagined.",
      client: "Kory",
      cta: "View More Details",
      images: {
        before:
          "https://cdn.decorilla.com/images/1200x740/91e72d4a-0fb5-4957-9c81-d65fd8474134/Sleek-Warm-Apartment-Design-Rendering.jpg?cv=1",
        after:
          "https://images.unsplash.com/photo-1617098474202-0d0d7f60c56b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzfHx8ZW58MHx8fHx8",
      },
    },
    {
      id: 2,
      challenge:
        "Our home felt outdated and lacked personality. We wanted a fresh, elegant look without losing comfort.",
      result:
        "The designers brought our vision to life perfectly. The final design feels modern, warm, and inviting.",
      client: "Ananya",
      cta: "View More Details",
      images: {
        before:
          "https://cdn.decorilla.com/images/1200x740/a579dbb9-940e-4f1e-8e8e-967460ab1b00/Black-and-White-LivingDining-Kitchen-Design-Rendering.jpg?cv=1",
        after:
          "https://images.unsplash.com/photo-1618221639244-c1a8502c0eb9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aW50ZXJpb3IlMjBkZXNpZ258ZW58MHwyfDB8fHww",
      },
    },
    {
      id: 3,
      challenge:
        "We needed functional interiors for a small apartment without making it feel cramped.",
      result:
        "The space feels larger, brighter, and beautifully organized. Every corner has a purpose now.",
      client: "Rohit",
      cta: "View More Details",
      images: {
        before:
          "https://cdn.decorilla.com/images/1200x740/b0123fe3-f535-488b-bd88-71a77be5ab1f/His-and-Hers-Home-Office-Design-Rendering.jpg?cv=1",
        after:
          "https://images.unsplash.com/photo-1615874694520-474822394e73?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aW50ZXJpb3IlMjBkZXNpZ258ZW58MHwyfDB8fHww",
      },
    },
    {
      id: 4,
      challenge:
        "We were confused about color palettes and furniture placement for our new home.",
      result:
        "The guidance was incredible. The colors, layout, and styling came together flawlessly.",
      client: "Meera",
      cta: "View More Details",
      images: {
        before:
          "https://cdn.decorilla.com/images/1200x740/9eb1df42-ea23-4516-818e-615225a6fbdc/New-Build-Modern-Home-Design-Rendering.jpg?cv=1",
        after:
          "https://images.unsplash.com/photo-1729086046027-09979ade13fd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGludGVyaW9yJTIwZGVzaWdufGVufDB8MnwwfHx8MA%3D%3D",
      },
    },
  ];

  const [index, setIndex] = useState(0);
  const [view, setView] = useState("after"); // default AFTER

  const nextImg = () => {
    setIndex((prev) => (prev + 1) % caseStudies.length);
  };

  const prevImg = () => {
    setIndex((prev) => (prev === 0 ? caseStudies.length - 1 : prev - 1));
  };

  return (
    <div
      className={` ${themeClasses} min-h-screen mt-6 p-3 flex flex-col items-center justify-center  px-4`}
    >
      {/* SLIDER */}
      <div className="flex gap-6 mb-4 text-sm font-semibold uppercase">
  <button
    onClick={() => setView("before")}
    className={`pb-1 border-b-2 transition-all duration-300 ${
      view === "before"
        ? theme === "dark"
          ? "border-white text-white"
          : "border-black text-black"
        : "border-transparent text-gray-500 hover:text-blue-500"
    }`}
  >
    Before
  </button>

  <button
    onClick={() => setView("after")}
    className={`pb-1 border-b-2 transition-all duration-300 ${
      view === "after"
        ? theme === "dark"
          ? "border-white text-white"
          : "border-black text-black"
        : "border-transparent text-gray-500 hover:text-blue-500"
    }`}
  >
    After
  </button>
</div>

      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
        {/* LEFT ARROW */}
        <button
          onClick={prevImg}
          className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20
             rounded-full p-4  shadow
             hover:scale-110 transition"
        >
          <FaLessThan />
        </button>

        {/* IMAGE SECTION */}
        <div className="lg:w-1/2 w-full h-72 lg:h-auto relative group">
          <img
            src={caseStudies[index]?.images[view]}
            alt={caseStudies[index]?.client}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* TEXT SECTION */}
        <div
          className={`lg:w-1/2 w-full p-8 flex flex-col justify-center ${themeClasses}`}
        >
          <h1 className="text-xs font-semibold uppercase">Client Challenge</h1>
          <p className="text-gray-600 mt-2">{caseStudies[index]?.challenge}</p>

          <h1 className={`text-xs font-semibold uppercase mt-8   `}>Result</h1>
          <p className="text-gray-600 mt-2 italic">
            “{caseStudies[index]?.result}”
          </p>

          <p className="text-gray-600 mt-2">– {caseStudies[index]?.client}</p>

          <button
            onClick={() => navigate(`/case-study/${caseStudies[index].id}`)}
            className={`w-fit px-6 py-3 mt-6 rounded-full border border-gray-300
             hover:bg-black hover:text-white transition ${themeClasses}`}
          >
            View More Details
          </button>
        </div>

        {/* RIGHT ARROW */}
        <button
          onClick={nextImg}
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20
             rounded-full p-4  shadow
             hover:scale-110 transition"
        >
          <FaGreaterThan />
        </button>
      </div>

      {/* DOTS */}
      <div className="mt-6 flex justify-center gap-3">
        {caseStudies.map((_, i) => (
          <span
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all
              ${index === i ? "bg-gray-700 scale-125" : "bg-gray-300"}
            `}
          />
        ))}
      </div>
    </div>
  );
}
