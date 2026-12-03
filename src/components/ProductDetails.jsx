import React, { useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import productsData from "../data/shopProductsData";
import { ThemeContext } from "../context/themeContext";
import { CartContext } from "../context/CartContext";
import ProductCard from "./productCard";

export default function ProductDetails() {
  const { id } = useParams();

  const { themeClasses } = useContext(ThemeContext);

  const {cart,addToCart} = useContext(CartContext)
  const navigate = useNavigate()

  const product = productsData.find(
    (item) => item.id === Number(id)
  );
  console.log(product)

  if (!product) {
    return (
      <div className={`min-h-screen py-20 ${themeClasses}`}>
        <h1>Product Not Found</h1>

        <Link to="/shop">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className={`min-h-screen py-20 ${themeClasses}`}>
      <div className="mx-auto grid w-[92%] max-w-6xl grid-cols-1 gap-10 md:grid-cols-2">

        {/* Product Image */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="h-[500px] w-full rounded-2xl object-cover"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">

          <p className="mb-3 text-sm uppercase tracking-widest">
            {product.category}
          </p>

          <h1 className="mb-4 text-4xl font-bold">
            {product.name}
          </h1>

          <div className="mb-4 flex items-center gap-3">
            <span className="text-2xl font-bold">
              ₹{product.price}
            </span>

            <span className="text-lg text-gray-400 line-through">
              ₹{product.oldPrice}
            </span>
          </div>

          <p className="mb-6">
            ⭐ {product.rating}
          </p>

          <p className="mb-8 text-lg leading-8">
            {product.description}
          </p>

{cart.includes(product) ?  <button onClick={()=>navigate('/cartpage')}  className="rounded-lg bg-black px-6 py-3 text-white">
            Go to Cart
          </button> : <button onClick={()=>addToCart(product)} className="rounded-lg bg-black px-6 py-3 text-white">
            Add to Cart
          </button>    

}

          <Link
            to="/shop"
            className="mt-5 inline-block bg-black text-white px-6 py-3 rounded-lg text-center "
          >
            ← Back to Shop
          </Link>

        </div>

      </div>
   
    </div>
  );
}
