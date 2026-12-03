import React, { useContext } from "react";
import { ThemeContext } from "../context/themeContext";

export default function Main() {
  const { theme} = useContext(ThemeContext);
  return (
    <>
      <div
        className={`w-full text-center  mt-20 sm:mt-24 md:mt-32 px-4 `}
      >
        <h1
          className={` ${theme === "dark" ? "text-black ": "text-white"}  font-bold
          text-3xl
          sm:text-4xl
          md:text-5xl
          lg:text-6xl
          xl:text-7xl
          leading-tight bg-transparent`}
        >
          Online Interior Design <br className="hidden sm:block" /> by Top
          Experts
        </h1>
        <p className={`${ theme === "dark" ? "text-black ": "text-white"} mt-5 text-2xl`}>Start transformation</p>
      </div>
    </>
  );
}
