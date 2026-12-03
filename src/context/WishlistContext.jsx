import React, { Children, createContext, useState } from "react";

export const WishlistContext = createContext();

export default function WishlistProvider({ children }) {
  const [wishList, setWishList] = useState([]);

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
