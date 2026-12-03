import React, { useContext } from 'react'
import { ThemeContext } from '../../context/themeContext';

export default function BlogCategorySelect({setCategory}) {

    const { themeClasses } = useContext(ThemeContext);
    const category = [
        "Real Stories",
        "Decor Trends",
        "Seasonal",
        "Business Office",
        "Style and Guides"
    ]
  return (
    <>
      <div className={`w-full flex gap-4 justify-center mt-20 flex-wrap `}>
    {category.map((item , index)=>(
       
            <button onClick={()=>setCategory(item) } key={index} className={` bg-black border font-semibold p-3 rounded-2xl ${themeClasses} active:bg-black active:text-white `}>{item}</button>
    )
        
    )}
      </div>
    </>
  )
}
