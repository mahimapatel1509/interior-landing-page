import React, { createContext, useState } from 'react'

export const CartContext = createContext();

export default function CartProvider({children}) {
    const [cart,setCart] = useState([])

const addToCart = (product)=>{
console.log(product)
setCart(prev => [...prev, product]);
console.log(cart)

}
  return (
    <>
      <CartContext.Provider value={{cart,setCart,addToCart}}>
        {children}
      </CartContext.Provider>
    </>
  )
}
