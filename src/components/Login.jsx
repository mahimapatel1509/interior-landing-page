import React, { useCallback, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/themeContext";
import { useForm } from "react-hook-form";
import { ApiUrls } from "../webServices/webApi";
import axiosClient from "../webServices/getWay";
import { toast } from "react-toastify";
import { LoginStatus } from "../context/Authentication";

export default function Login() {
 const { setIsAuthenticated,isAuthenticated } = useContext(LoginStatus);
const { theme } = useContext(ThemeContext);

const location = useLocation();
const navigate = useNavigate();

const {
  register,
  reset,
  handleSubmit,
  formState: { errors },
} = useForm();

const userLogin = useCallback(
  async (data) => {
    try {
      const res = await axiosClient.post(
        ApiUrls.LOGIN,
        data
      );

      if (res.data) {
        // Save authentication information
        localStorage.setItem(
          "accessToken",
          res.data.accessToken
        );

        localStorage.setItem(
          "refreshToken",
          res.data.refreshToken
        );

        localStorage.setItem("isAuthenticated", "true");

        // Update authentication state
        setIsAuthenticated(true);

        toast.success("Login successful!");

        // Go back to the page user originally came from
        navigate(location.state?.from || "/shop", {
          replace: true,
        });
      }
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message ||
          "Invalid username or password"
      );
    }
  },
  [setIsAuthenticated, navigate, location]
);

  return (
    <section
      className={`
        min-h-screen
        w-full
        flex items-center justify-center
        px-4 py-20
        sm:px-6
        md:px-10
        lg:px-16
        transition-colors duration-300
      
        ${theme === "dark" ? "bg-gray-950" : "bg-gray-100"}
      `}
    >
      <div
        className="
          w-full
          max-w-6xl
          min-h-[600px]
          grid
          grid-cols-1
          md:grid-cols-2
          overflow-hidden
          rounded-2xl
          shadow-2xl
        "
      >
        {/* ================= LEFT SIDE ================= */}

        <div
          className="
            relative
            hidden md:flex
            items-center
            justify-center
            min-h-[600px]
            bg-cover
            bg-center
          "
          style={{
            backgroundImage:
              "url('https://plus.unsplash.com/premium_photo-1706561252300-0dd41794af0c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDh8fHxlbnwwfHx8fHw%3D')",
          }}
        >
          {/* Image Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Content */}
          <div className="relative z-10 text-center text-white px-8">
            <h1 className="text-4xl lg:text-5xl font-bold">Welcome Back</h1>

            <p className="mt-4 text-base lg:text-lg text-gray-200">
              Login to continue your journey.
            </p>
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div
          className={`
            flex
            items-center
            justify-center
            px-5
            py-10
            sm:px-10
            lg:px-16
            transition-colors duration-300
            ${theme === "dark" ? "bg-gray-900" : "bg-white"}
          `}
        >
          <div className="w-full max-w-md">
            {/* Heading */}
            <div className="text-center mb-8">
              <h2
                className={`
                  text-3xl
                  sm:text-4xl
                  font-bold
                  ${theme === "dark" ? "text-white" : "text-gray-900"}
                `}
              >
                Login
              </h2>

              <p
                className={`
                  mt-2
                  text-sm
                  sm:text-base
                  ${theme === "dark" ? "text-gray-400" : "text-gray-500"}
                `}
              >
                Welcome back! Please login to your account.
              </p>
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={handleSubmit(userLogin)}>
              {/* Email */}
              <div>
                <label
                  className={`
                    block
                    mb-2
                    text-sm
                    font-medium
                    ${theme === "dark" ? "text-gray-200" : "text-gray-700"}
                  `}
                >
                  Username
                </label>

                <input
                  type="text"
                  placeholder="Enter your username"
                  {...register("username", {
                    required: "username is required !",
                  })}
                  className={`
                    ${errors.username?.message ? "border-red-500" : ""} 
                    w-full
                    px-4
                    py-3
                    rounded-lg
                    border
                    outline-none
                    transition
                    focus:ring-2
                    focus:ring-blue-500
                   
                    ${
                      theme === "dark"
                        ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
                        : "bg-white border-gray-300 text-gray-900 placeholder-gray-400"
                    }
                  `}
                />
                <p className="text-red-500 font-bold">
                  {errors.username?.message}
                </p>
              </div>

              {/* Password */}
              <div>
                <label
                  className={`
                    block
                    mb-2
                    text-sm
                    font-medium
                    ${theme === "dark" ? "text-gray-200" : "text-gray-700"}
                  `}
                >
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Enter your password"
                  {...register("password", {
                    required: "password is required !",
                  })}
                  className={`
                    w-full
                    px-4
                    py-3
                    rounded-lg
                    border
                    outline-none
                    transition
                    focus:ring-2
                    focus:ring-blue-500
                  ${errors.password?.message ? "border-red-500" : ""} 
                    ${
                      theme === "dark"
                        ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
                        : "bg-white border-gray-300 text-gray-900 placeholder-gray-400"
                    }
                  `}
                />
                <p className="text-red-500 font-bold">
                  {errors.password?.message}
                </p>
              </div>

              {/* Remember + Forgot */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label
                  className={`
                    flex
                    items-center
                    gap-2
                    text-sm
                    ${theme === "dark" ? "text-gray-400" : "text-gray-600"}
                  `}
                >
                  <input type="checkbox" className="accent-blue-600" />
                  Remember me
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm text-blue-500 hover:text-blue-600 hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="
                  w-full
                  py-3
                  rounded-lg
                  bg-blue-600
                  hover:bg-blue-700
                  active:scale-[0.98]
                  text-white
                  font-semibold
                  transition-all
                "
              >
                Login
              </button>
            </form>

            {/* Register */}
            <p
              className={`
                text-center
                mt-6
                text-sm
                ${theme === "dark" ? "text-gray-400" : "text-gray-600"}
              `}
            >
              Don't have an account?
              <Link
                onClick={() => navigate("/signup")}
                to="/signup"
                className="
                  text-blue-500
                  font-semibold
                  hover:underline
                "
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
