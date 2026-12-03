import { useContext, useEffect, useState } from "react";
import blogData from "../../data/blogData";
import { ThemeContext } from "../../context/themeContext";

export default function BlogHeroCarousel() {
const { theme } = useContext(ThemeContext);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        return (prevIndex + 1) % blogData.length;
      });
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const currentBlog = blogData[currentIndex];

  return (
    <section className='relative h-[500px] overflow-hidden ${themeClasses}'>
      <img
        src={currentBlog.image}
        alt={currentBlog.title}
        className="h-full w-full object-cover"
      />

      <div className="absolute inset-0 " />

      <div className={`absolute inset-0 flex items-center ${ theme === "dark"
      ? "text-black"
      : "text-white"}`}>
        <div className="mx-auto max-w-7xl px-6 ">
          <p className="mb-3 text-sm uppercase tracking-widest">
            {currentBlog.category}
          </p>

          <h1 className="max-w-2xl text-4xl font-semibold md:text-6xl">
            {currentBlog.title}
          </h1>

          <p className="mt-4 max-w-xl ">
            {currentBlog.description}
          </p>

          <p className="mt-4 text-sm">
            {currentBlog.readTime}
          </p>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {blogData.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all ${
              currentIndex === index
                ? "w-8 bg-white"
                : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
