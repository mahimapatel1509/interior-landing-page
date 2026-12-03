import React, { useContext } from "react";
import PortfolioBtn from "./portfolioBtn";
import { ThemeContext } from "../context/themeContext";

export default function InfiniteSlider() {
  const { themeClasses } = useContext(ThemeContext);
  const slider = [
    {
      img: "https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGludGVyaW9yJTIwZGVzaWdufGVufDB8MHwwfHx8MA%3D%3D",
    },
    {
      img: "https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGludGVyaW9yJTIwZGVzaWdufGVufDB8MHwwfHx8MA%3D%3D",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1733317278819-7b7318fa05b2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI0fHx8ZW58MHx8fHx8",
    },
    {
      img: "https://images.unsplash.com/photo-1618219740975-d40978bb7378?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGludGVyaW9yJTIwZGVzaWdufGVufDB8MHwwfHx8MA%3D%3D",
    },
    {
      img: "https://images.unsplash.com/photo-1618221381711-42ca8ab6e908?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGludGVyaW9yJTIwZGVzaWdufGVufDB8MHwwfHx8MA%3D%3D",
    },
    {
      img: "https://images.unsplash.com/photo-1606744824163-985d376605aa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aW50ZXJpb3IlMjBkZXNpZ258ZW58MHwwfDB8fHww",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661964056906-ed236b15df1b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM2fHx8ZW58MHx8fHx8",
    },
  ];
  return (
    <div className={` ${themeClasses} overflow-hidden w-full px-4 py-10 sm:px-8 md:px-16 lg:px-24`}>
      {/* Slider */}
      <div className="flex gap-6 sm:gap-8 md:gap-10 animation-slide">
        {slider.concat(slider).map((data, index) => (
          <div
            key={index}
            className="shrink-0 w-48 sm:w-56 md:w-64 lg:w-72"
          >
            <img
              src={data.img}
              alt=""
              className="w-full h-auto object-cover rounded-lg"
            />
          </div>
        ))}
      </div>

      {/* Button */}
      <PortfolioBtn className="mt-8 sm:mt-10 mx-auto block px-6 sm:px-8" />
    </div>
  );
}
