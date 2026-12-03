import React, { useContext } from "react";
import { ThemeContext } from "../context/themeContext";

export default function ClientsFeedback() {
   const { theme, setTheme, themeClasses } = useContext(ThemeContext);
  const feedbackData = [
  {
    id: 1,
    name: "Rohit Sharma",
    position: "Software Engineer",
    interiorRole: "Home Owner",
    message:
      "The interior team transformed my apartment beautifully. The space feels modern, elegant, and very comfortable. Highly professional work!",
    photo:
      "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Anjali Verma",
    position: "Marketing Manager",
    interiorRole: "Office Interior Client",
    message:
      "Excellent interior planning and execution. They understood our office requirements perfectly and delivered on time.",
    photo:
      "https://randomuser.me/api/portraits/women/45.jpg",
  },
  {
    id: 3,
    name: "leous arora",
    position: "Business Owner",
    interiorRole: "Commercial Space Client",
    message:
      "Very creative interior designs with premium quality materials. My showroom now attracts more customers.",
    photo:
      "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    id: 4,
    name: "teenu Singh",
    position: "Interior Blogger",
    interiorRole: "Studio Renovation Client",
    message:
      "Loved the attention to detail and design aesthetics. The team is skilled, friendly, and extremely professional.",
    photo:
      "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    id: 5,
    name: "Rahul Mehta",
    position: "Startup Founder",
    interiorRole: "Workspace Interior Client",
    message:
      "Our startup office interior turned out amazing. The design boosted productivity and created a positive vibe.",
    photo:
      "https://randomuser.me/api/portraits/men/77.jpg",
  },
];
  return (
    <>
      {/* Heading */}
      <div className={`text-center max-w-3xl mx-auto px-4 `} >
        <h1 className="text-2xl md:text-3xl font-semibold">
          Happy Clients. Beautiful Designs.
        </h1>
        <p className="mt-4 text-gray-600 text-sm md:text-base">
          Our customers love our professional virtual interior design services and here is why
          <a href="#" className="text-orange-500 font-medium hover:underline">
            See More Reviews
          </a>
        </p>
      </div>

      {/* FULL WIDTH BACKGROUND */}
      <section
        className={`w-full mt-10 bg-cover bg-center bg-no-repeat `}
         style={
    theme === "dark"
      ? {
        color:"white",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1775058782322-484d0dc9ee34?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fGludGVyaW9yJTIwZGFyayUyMGJhY2tncm91bmR8ZW58MHwwfDB8fHww')",
        }
      : { backgroundImage:
            "url(https://cdn.decorilla.com/images/1200/e5078b17-9664-4ba1-a8ff-5194fa8cc685/Reviews-about-Decorilla-interior-design-help.png?cv=1)"}
  }
    
      >
        {/* Inner Container */}
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6  `}>
            {feedbackData.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="p-6  backdrop-blur shadow-md rounded-xl hover:shadow-lg transition"
              >
                <p className=" italic text-sm md:text-base">
                  "{item.message}"
                </p>

                <div className="flex gap-4 mt-4 items-center">
                  <img
                    src={item.photo}
                    alt={item.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm ">
                      {item.position} • {item.interiorRole}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
