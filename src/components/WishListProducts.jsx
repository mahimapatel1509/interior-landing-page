import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaHeart, FaTrash } from "react-icons/fa";
import { WishlistContext } from "../context/WishlistContext";
import { ThemeContext } from "../context/themeContext";
import { CartContext } from "../context/CartContext";
import { Bounce, toast } from "react-toastify";
import { LoginStatus } from "../context/Authentication";

export default function WishlistProducts() {
  const { wishList, addWishList } = useContext(WishlistContext);
  const { themeClasses } = useContext(ThemeContext);
  const {isAuthenticated} = useContext(LoginStatus);
  const navigate = useNavigate()

  const {addToCart,cart} = useContext(CartContext)

  // for cart
  const handleCart = (e,product) => {
    e.preventDefault();
    e.stopPropagation();
   if (!isAuthenticated) {
  navigate("/signup", {
    state: {
      from: window.location.pathname
    }
  });

  return;
}
    toast.success("product added to cart", {
      position: "top-left",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    addToCart(product);
  };


  return (
    <section className={`min-h-screen  px-4 py-24 sm:px-6 lg:px-8 ${themeClasses}`}>
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold  sm:text-3xl">
              My Wishlist
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              {wishList.length}
              {wishList.length === 1 ? "item" : "items"} saved
            </p>
          </div>

          <FaHeart className="text-2xl text-red-500" />
        </div>

        {/* Empty Wishlist */}
        {wishList.length === 0 ? (
          <div className="flex min-h-100px flex-col items-center justify-center rounded-xl bg-white px-6 text-center shadow-sm">
            <FaHeart className="mb-4 text-5xl text-gray-300" />

            <h2 className="text-xl font-semibold text-gray-800">
              Your wishlist is empty
            </h2>

            <p className="mt-2 max-w-md text-sm text-gray-500">
              Save your favorite products here and come back to them later.
            </p>

            <Link
              to="/shop"
              className="mt-6 bg-black px-6 py-3 text-sm uppercase tracking-wider text-white transition hover:bg-gray-800"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (

          /* Wishlist Products */
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {wishList.map((product) => (
              <div
                key={product.id}
                className="group overflow-hidden rounded-lg bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* Image */}
                <div className="relative h-64 overflow-hidden bg-gray-100 sm:h-72">
                  <Link to={`/shop/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </Link>

                  {/* Remove Button */}
                  <button
                    onClick={() => addWishList(product)}
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-red-500 shadow-md transition hover:bg-red-500 hover:text-white"
                    aria-label="Remove from wishlist"
                  >
                    <FaTrash size={14} />
                  </button>
                </div>

                {/* Product Info */}
                <div className="p-4 sm:p-5">

                  <p className="mb-2 text-xs uppercase tracking-widest text-gray-500">
                    {product.category}
                  </p>

                  <Link to={`/shop/${product.id}`}>
                    <h2 className="mb-2 text-lg font-medium text-gray-900 transition hover:text-gray-600">
                      {product.name}
                    </h2>
                  </Link>

                  <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-gray-500">
                    {product.description}
                  </p>

                  {/* Price */}
                  <div className="mb-4 flex items-center gap-2">
                    <span className="text-lg font-semibold text-gray-900">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    {product.oldPrice && (
                      <span className="text-sm text-gray-400 line-through">
                        ₹{product.oldPrice.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2">
                    <Link
                      to={`/shop/${product.id}`}
                      className="flex-1 bg-black px-3 py-3 text-center text-xs uppercase tracking-wider text-white transition hover:bg-gray-800"
                    >
                      View Product
                    </Link>

                     {cart.some((item)=>item.id === product.id) ? (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                navigate("/cartpage");
              }}
              className="w-full bg-black px-4 py-3 text-sm uppercase tracking-wider text-white transition duration-300 hover:bg-gray-800"
            >
              Go to Cart
            </button>
          ) : (
            <button
              onClick={(e) => handleCart(e, product)}
              className="w-full bg-black px-4 py-3 text-sm uppercase tracking-wider text-white transition duration-300 hover:bg-gray-800"
            >
              Add to Cart
            </button>
          )}


                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}