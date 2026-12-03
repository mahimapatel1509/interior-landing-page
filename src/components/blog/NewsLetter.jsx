import React from "react";
import  { useContext, useState } from "react";
import { ThemeContext } from "../../context/themeContext";

export default function Newsletter() {
  const [email, setEmail] = useState("");
   const { themeClasses } = useContext(ThemeContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email");
      return;
    }

    console.log("Subscribed Email:", email);

    setEmail("");
  };

  return (
    <section className={`${themeClasses} px-4 py-20 sm:px-6 lg:px-8`}>
      <div className="mx-auto max-w-4xl text-center">

        {/* Label */}
        <p className="mb-4 text-xs uppercase tracking-[0.3em] ">
          Stay Inspired
        </p>

        {/* Heading */}
        <h2 className="text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
          Ideas for Your Space, Delivered
        </h2>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7  sm:text-base">
          Get thoughtful design inspiration, practical styling tips, and fresh
          ideas for creating a home that feels truly yours.
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="w-full border border-gray-300 bg-white px-5 py-4 text-sm outline-none transition focus:border-black"
          />

          <button
            type="submit"
            className="bg-black px-7 py-4 text-sm uppercase tracking-widest text-white transition hover:bg-gray-800"
          >
            Subscribe
          </button>
        </form>

        {/* Privacy Text */}
        <p className="mt-5 text-xs text-gray-500">
          No spam. Just thoughtful ideas for your home.
        </p>

      </div>
    </section>
  );
}