import React, { useContext, useRef, useState } from "react";
import productsData from "../data/shopProductsData";
import ProductCategory from "./productCategory";
import { ThemeContext } from "../context/themeContext";
import ProductCard from "./productCard";


export default function Shop() {
      const { themeClasses } = useContext(ThemeContext);
      
      const productSectionRef = useRef(null);
  const [category, setCategory] = useState("All");

const handleCategory = (categoryName)=>{
  setCategory(categoryName)

  setTimeout(() => {
    productSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    })
  }, 100);

}

  const filteredProducts =
    category === "All"
      ? productsData
      : productsData.filter(
          (item) => item.category === category
        );

  return (
    <div className={`py-20 ${themeClasses}`}>
      <ProductCategory setCategory={handleCategory} />

      <div ref={productSectionRef} className="mx-auto grid w-[92%] max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
          />
        ))}
      </div>
    </div>
  );
}