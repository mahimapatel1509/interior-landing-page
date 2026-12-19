import React, { createContext, useEffect, useState } from 'react'

export const CartContext = createContext();

export default function CartProvider({children}) {
   // 1. Restore cart from localStorage
    const [cart,setCart] = useState(()=>{
      try {
        const savedCart = localStorage.getItem("cart");
        return savedCart ? JSON.parse(savedCart) : [];
      } catch (error) {
        console.error("Error loading cart:", error);
        return []
      }
    })

      // 2. Save cart whenever cart state changes

      useEffect(()=>{
        localStorage.setItem("cart",JSON.stringify(cart));
      },[cart])


        // 3. Add product to cart

const addToCart = (product)=>{
console.log(product)
setCart((prev)=>{
  const existingProduct = prev.find((item)=>item.id === product.id)

  if(existingProduct){
    return prev.map((item)=> item.id === product.id ? {...item,quantity : (item.quantity || 1)+1}:item)
  }
  return [...prev,{...product,quantity:1}]

})


}




  return (
    <>
      <CartContext.Provider value={{cart,setCart,addToCart}}>
        {children}
      </CartContext.Provider>
    </>
  )
}
