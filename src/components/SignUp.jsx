import React, { useContext, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/themeContext";
import { useForm } from "react-hook-form";
import axiosClient from "../webServices/getWay";
import { ApiUrls } from "../webServices/webApi";
import { toast } from "react-toastify";

export default function SignUp() {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  // SIGNUP FUNCTION

  const userSignup = useCallback(
    async (data) => {
      try {
        // Don't send confirmPassword to API
        const userData = {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          username: data.username,
          password: data.password,
          phone: data.phone,
        };

        const res = await axiosClient.post(
          ApiUrls.ADD_USER,
          userData
        );

        console.log("Signup response:", res.data);

        if (res.data) {
          toast.success("Account created successfully!");

          reset();

          // Go to login after successful signup
          navigate("/login");
        }
      } catch (error) {
        console.log(error);

        toast.error(
          error.response?.data?.message ||
            "Signup failed. Please try again."
        );
      }
    },
    [navigate, reset]
  );

  return (
    <section
      className={`
        w-full
        min-h-screen
        flex
        items-center
        justify-center
        px-4
        py-6
        sm:px-6
        md:px-10
        lg:px-16
        transition-colors
        duration-300
        mt-10
        ${
          theme === "dark"
            ? "bg-gray-950"
            : "bg-gray-100"
        }
      `}
    >
      {/* ================= MAIN CARD ================= */}

      <div
        className="
          w-full
          max-w-5xl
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
            hidden
            md:flex
           
            items-center
            justify-center
            bg-cover
            bg-center
          "
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1606744837616-56c9a5c6a6eb?w=900&auto=format&fit=crop&q=80')",
          }}
        >
          {/* Overlay */}

          <div className="absolute inset-0 bg-black/50"></div>

          {/* Content */}

          <div className="relative z-10 px-8 text-center text-white">
            <h1 className="text-3xl font-bold lg:text-4xl">
              Create Your Account
            </h1>

            <p className="mt-3 text-sm text-gray-200 lg:text-base">
              Join us and start exploring beautiful products.
            </p>
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div
          className={`
            flex
            items-center
            justify-center
            px-4
            py-5
            sm:px-6
            lg:px-8
            transition-colors
            duration-300
            ${
              theme === "dark"
                ? "bg-gray-900"
                : "bg-white"
            }
          `}
        >
          <div className="w-full max-w-md">

            {/* ================= HEADING ================= */}

            <div className="mb-4 text-center">
              <h2
                className={`
                  text-2xl
                  font-bold
                  sm:text-3xl
                  ${
                    theme === "dark"
                      ? "text-white"
                      : "text-gray-900"
                  }
                `}
              >
                Sign Up
              </h2>

              <p
                className={`
                  mt-1
                  text-sm
                  ${
                    theme === "dark"
                      ? "text-gray-400"
                      : "text-gray-500"
                  }
                `}
              >
                Create your account to continue.
              </p>
            </div>

            {/* ================= FORM ================= */}

            <form
              onSubmit={handleSubmit(userSignup)}
              className="space-y-2.5"
            >
              {/* FIRST + LAST NAME */}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                {/* First Name */}

                <div>
                  <label className={labelClass(theme)}>
                    First Name
                  </label>

                  <input
                    type="text"
                    placeholder="First name"
                    {...register("firstName", {
                      required: "First name is required",
                    })}
                    className={inputClass(theme)}
                  />

                  <ErrorMessage>
                    {errors.firstName?.message}
                  </ErrorMessage>
                </div>

                {/* Last Name */}

                <div>
                  <label className={labelClass(theme)}>
                    Last Name
                  </label>

                  <input
                    type="text"
                    placeholder="Last name"
                    {...register("lastName", {
                      required: "Last name is required",
                    })}
                    className={inputClass(theme)}
                  />

                  <ErrorMessage>
                    {errors.lastName?.message}
                  </ErrorMessage>
                </div>
              </div>

              {/* USERNAME */}

              <div>
                <label className={labelClass(theme)}>
                  Username
                </label>

                <input
                  type="text"
                  placeholder="Enter username"
                  {...register("username", {
                    required: "Username is required",

                    minLength: {
                      value: 3,
                      message:
                        "Username must be at least 3 characters",
                    },
                  })}
                  className={inputClass(theme)}
                />

                <ErrorMessage>
                  {errors.username?.message}
                </ErrorMessage>
              </div>

              {/* EMAIL */}

              <div>
                <label className={labelClass(theme)}>
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Enter email"
                  {...register("email", {
                    required: "Email is required",

                    pattern: {
                      value: /^\S+@\S+\.\S+$/,
                      message: "Enter a valid email",
                    },
                  })}
                  className={inputClass(theme)}
                />

                <ErrorMessage>
                  {errors.email?.message}
                </ErrorMessage>
              </div>

              {/* MOBILE */}

              <div>
                <label className={labelClass(theme)}>
                  Mobile
                </label>

                <input
                  type="tel"
                  placeholder="Enter mobile number"
                  {...register("phone", {
                    required:
                      "Mobile number is required",

                    pattern: {
                      value: /^[0-9]{10}$/,
                      message:
                        "Enter a valid 10 digit number",
                    },
                  })}
                  className={inputClass(theme)}
                />

                <ErrorMessage>
                  {errors.phone?.message}
                </ErrorMessage>
              </div>

              {/* PASSWORD */}

              <div>
                <label className={labelClass(theme)}>
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Create password"
                  {...register("password", {
                    required: "Password is required",

                    minLength: {
                      value: 6,
                      message:
                        "Password must be at least 6 characters",
                    },
                  })}
                  className={inputClass(theme)}
                />

                <ErrorMessage>
                  {errors.password?.message}
                </ErrorMessage>
              </div>

              {/* CONFIRM PASSWORD */}

              <div>
                <label className={labelClass(theme)}>
                  Confirm Password
                </label>

                <input
                  type="password"
                  placeholder="Confirm password"
                  {...register("confirmPassword", {
                    required:
                      "Please confirm your password",

                    validate: (value) =>
                      value === password ||
                      "Passwords do not match",
                  })}
                  className={inputClass(theme)}
                />

                <ErrorMessage>
                  {errors.confirmPassword?.message}
                </ErrorMessage>
              </div>

              {/* TERMS */}

              <div>
                <label
                  className={`
                    flex
                    items-center
                    gap-2
                    text-sm
                    ${
                      theme === "dark"
                        ? "text-gray-400"
                        : "text-gray-600"
                    }
                  `}
                >
                  <input
                    type="checkbox"
                    {...register("terms", {
                      required:
                        "You must accept the terms",
                    })}
                    className="accent-blue-600"
                  />

                  <span>
                    I agree to the{" "}
                    <Link
                      to="/terms"
                      className="
                        text-blue-500
                        hover:underline
                      "
                    >
                      Terms & Conditions
                    </Link>
                  </span>
                </label>

                <ErrorMessage>
                  {errors.terms?.message}
                </ErrorMessage>
              </div>

              {/* SIGNUP BUTTON */}

              <button
                type="submit"
                className="
                  w-full
                  rounded-lg
                  bg-blue-600
                  py-2.5
                  font-semibold
                  text-white
                  transition
                  hover:bg-blue-700
                  active:scale-[0.98]
                "
              >
                Create Account
              </button>
            </form>

            {/* ================= LOGIN ================= */}

            <p
              className={`
                mt-3
                text-center
                text-sm
                ${
                  theme === "dark"
                    ? "text-gray-400"
                    : "text-gray-600"
                }
              `}
            >
              Already have an account?{" "}

              <Link
                to="/login"
                className="
                  font-semibold
                  text-blue-500
                  hover:underline
                "
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}


/* =====================================================
   REUSABLE LABEL CLASS
===================================================== */

function labelClass(theme) {
  return `
    mb-1
    block
    text-sm
    font-medium
    ${
      theme === "dark"
        ? "text-gray-200"
        : "text-gray-700"
    }
  `;
}


/* =====================================================
   REUSABLE INPUT CLASS
===================================================== */

function inputClass(theme) {
  return `
    w-full
    rounded-lg
    border
    px-3
    py-1.5
    text-sm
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


/* =====================================================
   ERROR MESSAGE
===================================================== */

function ErrorMessage({ children }) {
  return (
    <p className="mt-0.5 text-xs font-medium text-red-500">
      {children}
    </p>
  );
}