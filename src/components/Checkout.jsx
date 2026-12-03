import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { ThemeContext } from "../context/themeContext";
import { toast } from "react-toastify";

export default function Checkout() {
  const { cart, setCart } = useContext(CartContext);
  const { theme } = useContext(ThemeContext);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");

  // Calculate total
  const subtotal = cart.reduce(
    (total, item) =>
      total + item.price * (item.quantity || 1),
    0
  );

  const shipping = subtotal > 1000 ? 0 : 100;

  const total = subtotal + shipping;

  // Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Place Order
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    const {
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      state,
      pincode,
    } = formData;

    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !address ||
      !city ||
      !state ||
      !pincode
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    // Create order object
    const order = {
      id:  Date.now(),
      products: cart,
      customer: formData,
      paymentMethod,
      subtotal,
      shipping,
      total,
      orderDate: new Date().toISOString(),
      status: "Pending",
    };

    console.log("Order:", order);

    // Temporary storage
    localStorage.setItem(
      "lastOrder",
      JSON.stringify(order)
    );

    // Empty cart
    setCart([]);

    toast.success("Order placed successfully!");

    navigate("/order-success");
  };

  // Empty cart
  if (cart.length === 0) {
    return (
      <div
        className={`
          min-h-screen
          flex
          flex-col
          items-center
          justify-center
          px-4
          ${theme === "dark"
            ? "bg-gray-950 text-white"
            : "bg-gray-100 text-gray-900"}
        `}
      >
        <h1 className="text-3xl font-bold">
          Your cart is empty 🛒
        </h1>

        <button
          onClick={() => navigate("/shop")}
          className="
            mt-6
            rounded-lg
            bg-black
            px-6
            py-3
            text-white
            hover:bg-gray-800
          "
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div
      className={`
        min-h-screen
        px-4
        py-16
        sm:px-6
        lg:px-10
        ${
          theme === "dark"
            ? "bg-gray-950 text-white"
            : "bg-gray-100 text-gray-900"
        }
      `}
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <div className="mb-10">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Checkout
          </h1>

          <p
            className={
              theme === "dark"
                ? "mt-2 text-gray-400"
                : "mt-2 text-gray-500"
            }
          >
            Complete your information to place your order.
          </p>
        </div>

        <form onSubmit={handlePlaceOrder}>

          <div className="grid gap-10 lg:grid-cols-3">

            {/* ================= LEFT ================= */}

            <div className="space-y-8 lg:col-span-2">

              {/* Contact Information */}

              <div
                className={`
                  rounded-xl
                  border
                  p-6
                  shadow-sm
                  ${
                    theme === "dark"
                      ? "border-gray-700 bg-gray-900"
                      : "border-gray-200 bg-white"
                  }
                `}
              >
                <h2 className="mb-6 text-2xl font-semibold">
                  Contact Information
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">

                  <Input
                    label="First Name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    theme={theme}
                    required
                  />

                  <Input
                    label="Last Name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    theme={theme}
                    required
                  />

                  <Input
                    label="Email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    theme={theme}
                    required
                  />

                  <Input
                    label="Phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    theme={theme}
                    required
                  />

                </div>
              </div>

              {/* Shipping Address */}

              <div
                className={`
                  rounded-xl
                  border
                  p-6
                  shadow-sm
                  ${
                    theme === "dark"
                      ? "border-gray-700 bg-gray-900"
                      : "border-gray-200 bg-white"
                  }
                `}
              >
                <h2 className="mb-6 text-2xl font-semibold">
                  Shipping Address
                </h2>

                <div className="space-y-5">

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Address
                    </label>

                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="House no, street, area"
                      rows="3"
                      className={inputClass(theme)}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">

                    <Input
                      label="City"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      theme={theme}
                      required
                    />

                    <Input
                      label="State"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      theme={theme}
                      required
                    />

                    <Input
                      label="Pincode"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      theme={theme}
                      required
                    />

                  </div>
                </div>
              </div>

              {/* Payment */}

              <div
                className={`
                  rounded-xl
                  border
                  p-6
                  shadow-sm
                  ${
                    theme === "dark"
                      ? "border-gray-700 bg-gray-900"
                      : "border-gray-200 bg-white"
                  }
                `}
              >
                <h2 className="mb-6 text-2xl font-semibold">
                  Payment Method
                </h2>

                <div className="space-y-4">

                  <label
                    className="
                      flex
                      cursor-pointer
                      items-center
                      gap-3
                      rounded-lg
                      border
                      p-4
                    "
                  >
                    <input
                      type="radio"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value)
                      }
                    />

                    <div>
                      <p className="font-semibold">
                        Cash on Delivery
                      </p>

                      <p className="text-sm text-gray-500">
                        Pay when your order arrives.
                      </p>
                    </div>
                  </label>

                  <label
                    className="
                      flex
                      cursor-pointer
                      items-center
                      gap-3
                      rounded-lg
                      border
                      p-4
                    "
                  >
                    <input
                      type="radio"
                      value="card"
                      checked={paymentMethod === "card"}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value)
                      }
                    />

                    <div>
                      <p className="font-semibold">
                        Credit / Debit Card
                      </p>

                      <p className="text-sm text-gray-500">
                        Payment gateway can be added later.
                      </p>
                    </div>
                  </label>

                </div>
              </div>
            </div>

            {/* ================= RIGHT ================= */}

            <div className="lg:col-span-1">

              <div
                className={`
                  sticky
                  top-24
                  rounded-xl
                  border
                  p-6
                  shadow-md
                  ${
                    theme === "dark"
                      ? "border-gray-700 bg-gray-900"
                      : "border-gray-200 bg-white"
                  }
                `}
              >
                <h2 className="mb-6 text-2xl font-semibold">
                  Order Summary
                </h2>

                {/* Products */}

                <div className="max-h-80 space-y-4 overflow-y-auto pr-2">

                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="
                          h-16
                          w-16
                          rounded-lg
                          object-cover
                        "
                      />

                      <div className="flex-1">
                        <h3 className="line-clamp-1 font-medium">
                          {item.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                          Qty: {item.quantity || 1}
                        </p>
                      </div>

                      <p className="font-semibold">
                        ₹
                        {(
                          item.price *
                          (item.quantity || 1)
                        ).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}

                </div>

                <hr className="my-6" />

                {/* Subtotal */}

                <div className="mb-3 flex justify-between">
                  <span>Subtotal</span>

                  <span>
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                {/* Shipping */}

                <div className="mb-4 flex justify-between">
                  <span>Shipping</span>

                  <span>
                    {shipping === 0
                      ? "FREE"
                      : `₹${shipping}`}
                  </span>
                </div>

                <hr className="mb-4" />

                {/* Total */}

                <div className="mb-6 flex justify-between text-xl font-bold">
                  <span>Total</span>

                  <span>
                    ₹{total.toLocaleString("en-IN")}
                  </span>
                </div>

                {/* Place Order */}

                <button
                  type="submit"
                  className="
                    w-full
                    rounded-lg
                    bg-black
                    py-3
                    font-semibold
                    text-white
                    transition
                    hover:bg-gray-800
                  "
                >
                  Place Order
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/cartpage")}
                  className="
                    mt-3
                    w-full
                    rounded-lg
                    border
                    py-3
                    font-semibold
                    transition
                    hover:bg-gray-100
                    dark:hover:bg-gray-800
                  "
                >
                  Back to Cart
                </button>

              </div>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}


/* ================= INPUT ================= */

function Input({
  label,
  type = "text",
  name,
  value,
  onChange,
  theme,
  required,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={`Enter ${label.toLowerCase()}`}
        className={inputClass(theme)}
      />
    </div>
  );
}


/* ================= INPUT STYLE ================= */

function inputClass(theme) {
  return `
    w-full
    rounded-lg
    border
    px-4
    py-3
    outline-none
    transition
    focus:ring-2
    focus:ring-blue-500
    ${
      theme === "dark"
        ? "border-gray-700 bg-gray-800 text-white placeholder-gray-500"
        : "border-gray-300 bg-white text-gray-900 placeholder-gray-400"
    }
  `;
}