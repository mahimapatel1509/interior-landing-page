import React, { Children, createContext, useEffect, useState } from "react";

export const WishlistContext = createContext();

export default function WishlistProvider({ children }) {


 // 1. Load wishlist from localStorage
   const [wishList, setWishList] = useState(()=>{
    try {
      const savedWishlist =  localStorage.getItem("wishlist")
      return savedWishlist ? JSON.parse(savedWishlist) : []
    } catch (error) {
      console.error("Error loading wishlist:", error);
      return [];
    }
   });

     // 2. Save wishlist whenever it changes

     useEffect(()=>{
      localStorage.setItem("wishlist",JSON.stringify(wishList))
     },[wishList])

       // 3. Add or remove wishlist product

       

  const addWishList = (product) => {
    setWishList((prev) => {
      const isAlreadyWishlist = prev.some((item) => item.id === product.id);

      if (isAlreadyWishlist) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  return (
    <>
      <WishlistContext.Provider value={{ wishList, addWishList }}>
        {children}
      </WishlistContext.Provider>
    </>
  );
}
