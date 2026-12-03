import React, { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../context/themeContext";

export default function Testimonial() {
   const { themeClasses } = useContext(ThemeContext);
  const testimonialsData = [
    {
      id: 1,
      name: "Anjali Verma",
      location: "mumbai, MH",
      rating: 5,
      message:
        "The designers understood my taste perfectly. My living room looks elegant and spacious now. Highly recommended!",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      id: 2,
      name: "Rahul Sharma",
      location: "jaipur, rajastan",
      rating: 4,
      message:
        "Very smooth experience from consultation to final design. Great ideas and professional support throughout.",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 3,
      name: "Neha sharma",
      location: "Ahmedabad, GJ",
      rating: 5,
      message:
        "I loved the 3D design and color suggestions. Everything was well planned and executed beautifully.",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 4,
      name: "Amit Singh",
      location: "Delhi",
      rating: 5,
      message:
        "Excellent service! The one-on-one consultation helped me make the right decisions for my home interior.",
      image: "https://randomuser.me/api/portraits/men/76.jpg",
    },
    {
      id: 5,
      name: "Pooja Mehta",
      location: "Mumbai, MH",
      rating: 4,
      message:
        "Creative designers with modern ideas. The final design exceeded my expectations.",
      image: "https://randomuser.me/api/portraits/women/12.jpg",
    },
  ];

  const [index, setIndex] = useState(0);

  // auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 5000); // change every 3 seconds

    return () => clearInterval(interval); // cleanup
  }, []);

  const data = testimonialsData[index];

  return (
    <div className={` ${themeClasses} flex items-center justify-center px-4 `}>
      <div className="w-full shadow-2xl rounded-3xl p-8 text-center transition-all duration-500">

        <img
          src={data.image}
          alt={data.name}
          className="w-28 h-28 mx-auto rounded-full object-cover"
        />

        <p className="mt-6 text-gray-600 italic text-lg">
          “{data.message}”
        </p>

        <h3 className="mt-4 text-xl font-semibold">{data.name}</h3>
        <p className="text-gray-500">{data.location}</p>

      </div>
    </div>
  );
}

