import React, { useContext } from "react";
import { ThemeContext } from "../../context/themeContext";

export default function FeaturedArticle() {
  const { theme } = useContext(ThemeContext);

  return (
    <section
      className="
        relative
        flex
        min-h-[650px]
        w-full
        items-center
        justify-center
        bg-cover
        bg-center
        px-4
        py-20
        sm:min-h-[700px]
        sm:px-6
        md:min-h-[750px]
        lg:min-h-screen
      "
      style={{
        backgroundImage:
          "url(https://plus.unsplash.com/premium_photo-1683122013362-05a1c6b768f9?w=1200&auto=format&fit=crop&q=80)",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div
        className={`
          relative
          z-10
          mx-auto
          w-full
          max-w-5xl
          text-center
          ${theme === "dark" ? "text-white" : "text-white"}
        `}
      >
        {/* Category */}
        <p
          className="
            mb-4
            text-xs
            font-medium
            uppercase
            tracking-[0.3em]
            text-gray-200
            sm:text-sm
          "
        >
          Featured Article
        </p>

        {/* Heading */}
        <h1
          className="
            mx-auto
            max-w-4xl
            text-3xl
            font-bold
            leading-tight
            sm:text-4xl
            md:text-5xl
            lg:text-6xl
            xl:text-7xl
          "
        >
          How to Create a Calm and Beautiful Living Room
        </h1>

        {/* Description */}
        <p
          className="
            mx-auto
            mt-6
            max-w-2xl
            text-sm
            leading-7
            text-gray-200
            sm:text-base
            sm:leading-8
            md:text-lg
          "
        >
          Your living room is more than just a space for furniture. It is where
          conversations happen, memories are made, and everyday life unfolds.
          Learn how to combine natural colors, comfortable furniture, soft
          lighting, and thoughtful details to create a warm and inviting living
          room.
        </p>

       
      </div>
    </section>
  );
}
