import React, { useContext, useState } from 'react'
import { ThemeContext } from '../context/themeContext';


export default function IconSlider() {
   const {  themeClasses } = useContext(ThemeContext);
   
const interiorData = [
  {
    id: 1,
    title: "Modern Living Room",
    description:
      "A clean and elegant living room design with neutral colors, modern furniture, and natural lighting.",
    image:
      "https://images.unsplash.com/photo-1615875474908-f403116f5287?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGludGVyaW9yJTIwZGVzaWdufGVufDB8MnwwfHx8MA%3D%3D",
  },
  {
    id: 2,
    title: "Luxury Bedroom",
    description:
      "A cozy luxury bedroom with warm tones, soft lighting, and premium textures for ultimate comfort.",
    image:
      "https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGludGVyaW9yJTIwZGVzaWdufGVufDB8MnwwfHx8MA%3D%3D",
  },
  {
    id: 3,
    title: "Minimalist Kitchen",
    description:
      "A sleek minimalist kitchen with modern cabinets, smart storage, and elegant finishes.",
    image:
      "https://images.unsplash.com/photo-1615528650248-8630bcd26814?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGludGVyaW9yJTIwZGVzaWdufGVufDB8MnwwfHx8MA%3D%3D",
  },
  {
    id: 4,
    title: "Elegant Dining Area",
    description:
      "A stylish dining space designed for comfort and aesthetics with balanced lighting and décor.",
    image:
      "https://images.unsplash.com/photo-1618220252344-8ec99ec624b1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGludGVyaW9yJTIwZGVzaWdufGVufDB8MnwwfHx8MA%3D%3D",
  },
  {
    id: 5,
    title: "Contemporary Office",
    description:
      "A modern home office interior designed to boost productivity with smart layouts and lighting.",
    image:
      "https://images.unsplash.com/photo-1615529162924-f8605388461d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGludGVyaW9yJTIwZGVzaWdufGVufDB8MnwwfHx8MA%3D%3D",
  },
];
  
    const [index,setIndex] = useState(0)
    
    const nextCard = ()=>{
        setIndex((prev)=>(prev+1)%interiorData.length)
    }
   
    const prevCard = ()=>{
        setIndex((prev)=>
            prev === 0 ? interiorData.length - 1 : prev - 1
        )
    }
    
  return (
     <div className={`${themeClasses} min-h-screen relative flex items-center justify-center  px-4`}>

  <div className={` relative w-full max-w-5xl  rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row`}>
    
    {/* Image Section */}
    <div className="lg:w-1/2 w-full h-72 lg:h-auto relative group">
      <img
        src={interiorData[index]?.image}
        alt={interiorData[index]?.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/20" />
    </div>

    {/* Text Section */}
    <div className="lg:w-1/2 w-full p-8 flex flex-col justify-center">
      <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight">
        {interiorData[index]?.title}
      </h2>

      <p className="mt-4 text-gray-600 leading-relaxed">
        {interiorData[index]?.description}
      </p>

      {/* Controls */}
      <div className="mt-8 flex items-center gap-4">
        <button
          onClick={prevCard}
          className="px-6 py-2 rounded-full border border-gray-300
                     hover:bg-black hover:text-white
                     transition-all duration-300"
        >
          ← Prev
        </button>

        <button
          onClick={nextCard}
          className="px-6 py-2 rounded-full bg-black text-white
                     hover:scale-105 transition-all duration-300"
        >
          Next →
        </button>
      </div>
    </div>

  </div>
</div>

  )
}
