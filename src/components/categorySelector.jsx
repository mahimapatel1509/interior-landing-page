import { useContext, useState } from "react";
import { ThemeContext } from "../context/themeContext";

const categories = [
  "Living Room",
  "Bedroom",
  "Kitchen",
  "Bathroom",
  "Office",
];

export default function CategorySelector({ onChange }) {
  const { theme } = useContext(ThemeContext);

  const [active, setActive] = useState("Living Room");

  const handleSelect = (category) => {
    setActive(category);

    if (onChange) {
      onChange(category);
    }
  };

  return (
    <div className="w-full flex justify-center mt-10">
      {/* Category Container */}
      <div
        className={`
          flex gap-3 flex-wrap
          px-5 py-3 rounded-full
          backdrop-blur-md
          transition-colors duration-300 mx-3

          ${
            theme === "dark"
              ? "bg-white/10 text-white"
              : "bg-black/10 text-black"
          }
        `}
      >
        {categories.map((category) => {
          const isActive = active === category;

          return (
            <button
              key={category}
              onClick={() => handleSelect(category)}
              className={`
                px-5 py-2
                rounded-full
                text-sm
                font-medium
                transition-all
                duration-300

                ${
                  isActive
                    ? theme === "dark"
                      ? "bg-white text-black shadow-lg"
                      : "bg-black text-white shadow-lg"
                    : theme === "dark"
                      ? "text-white hover:bg-white/20"
                      : "text-black hover:bg-black/10"
                }
              `}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}