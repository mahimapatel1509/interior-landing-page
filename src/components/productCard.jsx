import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { WishlistContext } from "../context/WishlistContext";
import { FaHeart } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { LoginStatus } from "../context/Authentication";
import Login from "./Login";
import { Bounce, toast } from "react-toastify";

export default function ProductCard({ product }) {
  const { wishList, addWishList } = useContext(WishlistContext);
  const { cart, addToCart } = useContext(CartContext);
  const { isAuthenticated } = useContext(LoginStatus);
  const navigate = useNavigate();

const handleWishlist = (e) => {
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

  addWishList(product);
     toast.success("product added to Wishlist ", {
      position: "bottom-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
      transition: Bounce,
    });
};

  // for cart
  const handleCart = (e) => {
      e.preventDefault();
    e.stopPropagation();
     if (!isAuthenticated) {
    navigate("/login", {
      state: {
        from: window.location.pathname
      }
    });

    return;
  }

  addToCart(product);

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
    })
  
  }

  return (
    <Link to={`/shop/${product.id}`}>
      <div className="group overflow-hidden border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        {/* Image */}
        <div className="relative h-64 overflow-hidden bg-gray-100 sm:h-72">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* New Badge */}
          {product.isNew && (
            <span className="absolute left-4 top-4 bg-black px-3 py-1 text-xs uppercase tracking-wider text-white">
              New
            </span>
          )}

          {/* Wishlist Button */}
          <button
            onClick={(e) => handleWishlist(e, product)}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-700 shadow-md transition hover:bg-black hover:text-white"
          >
            {wishList.some((item) => item.id === product.id) ? (
              <FaHeart className="text-2xl text-red-500" />
            ) : (
              "♡"
            )}
          </button>
        </div>

        {/* Product Information */}
        <div className="p-4 sm:p-5">
          {/* Category */}
          <p className="mb-2 text-xs uppercase tracking-widest text-gray-500">
            {product.category}
          </p>

          {/* Product Name */}
          <h2 className="mb-2 text-lg font-medium text-gray-900">
            {product.name}
          </h2>

          {/* Description */}
          <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-gray-500">
            {product.description}
          </p>

          {/* Price and Rating */}
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-lg font-semibold text-gray-900">
                ₹{product.price.toLocaleString("en-IN")}
              </span>

              {product.oldPrice && (
                <span className="text-sm text-gray-400 line-through">
                  ₹{product.oldPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            <span className="whitespace-nowrap text-sm">
              ⭐ {product.rating}
            </span>
          </div>

          {/* Add to Cart */}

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
    </Link>
  );
}
