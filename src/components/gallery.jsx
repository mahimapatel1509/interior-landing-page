import React, { useContext, useState } from 'react'
import designData from "../data/designData";
import CategorySelector from './CategorySelector';
import { ThemeContext } from '../context/themeContext';

export default function Gallery() {
   const { themeClasses } = useContext(ThemeContext);
  const [selectedCategory,setSelectedCategory] = useState("Living Room")
  const filterDesign = designData.filter(item => item.category === selectedCategory)
  return (
    <>
       <section className={`py-20 ${themeClasses}`}>
      {/* Category Selector */}
      <CategorySelector onChange={setSelectedCategory} />

      {/* Cards */}
      <div className="max-w-7xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6">
        {filterDesign.map((item) => (
          <div
            key={item.id}
            className="group rounded-xl overflow-hidden  shadow-lg"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="p-4 ">
              <h3 className="font-semibold text-lg">
                {item.title}
              </h3>
              <p className="text-sm opacity-60">
                {item.category}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
    </>
  )
}

