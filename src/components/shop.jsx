import React, { useContext, useState } from "react";
import productsData from "../data/shopProductsData";
import ProductCategory from "./productCategory";
import ProductCard from "./ProductCard";
import { ThemeContext } from "../context/themeContext";


export default function Shop() {
      const { themeClasses } = useContext(ThemeContext);
      
      
  const [category, setCategory] = useState("All");

  const filteredProducts =
    category === "All"
      ? productsData
      : productsData.filter(
          (item) => item.category === category
        );

  return (
    <div className={`py-20 ${themeClasses}`}>
      <ProductCategory setCategory={setCategory} />

      <div className="mx-auto grid w-[92%] max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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