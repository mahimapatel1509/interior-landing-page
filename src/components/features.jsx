import React, { useContext } from "react";
import { FiCalendar, FiDollarSign, FiHeart } from "react-icons/fi";
import { ThemeContext } from "../context/themeContext";

export default function Features() {
   const { theme, setTheme, themeClasses } = useContext(ThemeContext);
  const features = [
    {
      id: 1,
      icon: <FiCalendar size={32} />,
      title: "Save Time",
      desc: "Realistic 3D model & top professional help to take the guesswork out of the designing process.",
    },
    {
      id: 2,
      icon: <FiDollarSign size={32} />,
      title: "Save Money",
      desc: "Top talent for up to 80% less than traditional interior design & trade discounts of 5% to 45% at the top vendors.",
    },
    {
      id: 3,
      icon: <FiHeart size={32} />,
      title: "Convenient & Stress Free",
      desc: "A fun and easy white-glove service including everything from design to convenient ordering.",
    },
  ];

  return (
    <section className={`w-full py-16 px-4 ${themeClasses}`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((item) => (
          <div
            key={item.id}
            className="relative border border-gray-200 rounded-2xl px-8 pt-14 pb-10 text-center "
          >
            {/* Icon */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2  px-3">
              <div className="text-[#b59b6a] ">
                {item.icon}
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">
              {item.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
