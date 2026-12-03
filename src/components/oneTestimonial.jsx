import React, { useContext } from 'react'
import { ThemeContext } from '../context/themeContext';

export default function OneTestimonial() {
   const {  themeClasses } = useContext(ThemeContext);
  return (
    <>
      
  <div className={`flex flex-col items-center justify-center gap-6 p-6 mt-10 ${themeClasses}`} >
    
      <div
        className="flex items-center gap-6 max-w-3xl  shadow-lg p-6 rounded-2xl"
      >
        <img
          className="w-24 h-24 rounded-2xl object-cover"
          src="https://cdn.decorilla.com/imgp/jpg/d28e76cb-139a-49e3-83c8-ccadfd1a99aa/Martha-Stewart-virtual-interior-design-review.jpg"
          alt="https://cdn.decorilla.com/imgp/jpg/d28e76cb-139a-49e3-83c8-ccadfd1a99aa/Martha-Stewart-virtual-interior-design-review.jpg"
        />

        <div>
      
            <p className="text-sm text-gray-500">“We recommend Interior as the best online interior design service due to its comprehensive full-service offerings.”</p>
          <h3 className="mt-3 font-semibold">-Martha Stewart </h3>
        
        </div>
      </div>
   
  </div>


    </>
  )
}
