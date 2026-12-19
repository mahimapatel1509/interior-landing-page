import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { ThemeContext } from "../context/themeContext";
import { toast } from "react-toastify";
import {  useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, setCart } = useContext(CartContext);
  const { themeClasses } = useContext(ThemeContext);
const navigate = useNavigate()
  // Increase Quantity
const increaseQty = (id) => {
  const updatedCart = cart.map((item) =>
    item.id === id
      ? {
          ...item,
          quantity: (item.quantity || 1) + 1,
        }
      : item
  );
  console.log(CartContext)

  setCart(updatedCart);
};

  // Decrease Quantity
const decreaseQty = (id) => {
  const updatedCart = cart.map((item) =>
    item.id === id
      ? {
          ...item,
          quantity: Math.max((item.quantity || 1) - 1, 1),
        }
      : item
  );

  setCart(updatedCart);
};

  // Remove Product
  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    toast.warn("product remove from cart")
    setCart(updatedCart);
  };

  // Total Price
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );
console.log(totalPrice)

  if (cart.length === 0) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <h1 className="text-3xl font-semibold">
          🛒 Your Cart is Empty
        </h1>
      </div>
    );
  }

  return (
    <div className={`py-20  max-w-8xl px-6  ${themeClasses}`}>
      <h1 className="mb-10 text-4xl font-bold">Shopping Cart</h1>

      <div className="grid   gap-10 lg:grid-cols-3 ">
        {/* Cart Items */}
        <div className="scrollbar-hide space-y-6 lg:col-span-2 max-h-150 overflow-y-auto pr-3">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-5 rounded-lg border p-5 shadow-sm sm:flex-row"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-40 w-40 rounded-lg object-cover"
              />

              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <h2 className="text-xl font-semibold">
                    {item.name}
                  </h2>

                  <p>{item.category}</p>

                  <p className="mt-2 text-lg font-medium"><del className="p-2">{item.oldPrice}</del>
                    ₹{(item.price * (item.quantity || 1)).toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="rounded shadow  px-3 py-1"
                  >
                    -
                  </button>

                  <span className="text-lg  ">
                    {item.quantity?item.quantity:1}
                  </span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="rounded  px-3 py-1 shadow"
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="ml-auto rounded bg-red-500 px-4 py-2  hover:bg-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="h-fit rounded-lg border p-6 shadow-md">
          <h2 className="mb-6 text-2xl font-semibold">
            Order Summary
          </h2>

          <div className="mb-4 flex justify-between">
            <span>Items</span>
            <span>{cart.length}</span>
          </div>

          <div className="mb-6 flex justify-between">
            <span>Total</span>
            <span className="text-xl font-bold">
              ₹{totalPrice}
            </span>
          </div>

          <button  onClick={() => navigate("/checkout")} className="w-full rounded bg-black py-3 text-white hover:bg-gray-800">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
