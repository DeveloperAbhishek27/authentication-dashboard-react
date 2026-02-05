import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiEye, FiEyeOff, FiMail, FiLock } from "react-icons/fi";
import { NavLink, useNavigate } from "react-router-dom";
import { showToast } from "../Alert/Toast";
import { loginUser, getToken } from "../../services/api";
import { cardFadeUp, fadeDown } from "../../data/motionVariants";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    Email: "",
    Password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.Email) {
      showToast.warning("Please Enter Your Email");
      return;
    }

    if (!formData.Password) {
      showToast.warning("Please Enter Your Password");
      return;
    }

    try {
      // 1️⃣ LOGIN API
      const loginRes = await loginUser({
        Email: formData.Email,
        Password: formData.Password,
      });

      console.log("LOGIN RESPONSE", loginRes);

      if (loginRes?.errorCode === 200) {
        const tokenRes = await getToken({
          username: formData.Email,
          password: formData.Password,
          Type: 1,
        });
        console.log("TOKEN RESPONSE", tokenRes);
        if (tokenRes?.status === true) {
          localStorage.setItem("token", tokenRes.data);
          showToast.success("Login successful");
          navigate("/dashboard");
        } else {
          showToast.error("Token generation failed");
        }
      } else {
        showToast.error(loginRes?.data || "Invalid credentials");
      }
    } catch (error) {
      console.error(" Login Error ", error);
      showToast.error("Server error");
    }
  };

  return (
    <div
      className="min-h-screen px-6 sm:p-8 lg:px-14 grid grid-cols-1 md:grid-cols-2 place-items-center relative gap-6 bg-cover bg-center"
      style={{ backgroundImage: "url('/login.webp')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-brand/90 to-black pointer-events-none"></div>

      <motion.div
        variants={fadeDown}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full h-full flex sm:items-center  md:pt-0 sm:pt-20 items-end"
      >
        <div className="absolute top-20     hidden md:block   z-20">
          <NavLink
            to="/"
            className="
      group flex items-center gap-3
      transition-all duration-300
    "
          >
            {/* Icon bubble */}
            <span
              className="
        flex items-center justify-center
        w-9 h-9 rounded-full
        bg-white 
        text-white text-sm font-bold
        shadow-lg
        group-hover:scale-110 transition
      "
            >
              ⚡
            </span>

            {/* Text */}
            <span className="text-white font-semibold tracking-wide text-sm md:text-base">
              User System
            </span>
          </NavLink>
        </div>
        <h1
          className=" max-w-xl mx-auto font-extralight  md:text-left text-center tracking-tight
             text-transparent bg-clip-text
             bg-gradient-to-r from-white via-gray-100 to-gray-400
             text-4xl sm:text-5xl md:text-5xl lg:text-6xl "
        >
          <span className="leading-[1.2] block pb-3">
            Welcome back, <br />
            we’re glad to see you again
          </span>
        </h1>
      </motion.div>

      <motion.div
        variants={cardFadeUp}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-lg bg-white 
               border border-white/30 p-10 rounded-md shadow-2xl"
      >
        <h2 className="headingH2 font-bold text-center mb-8">Login Account</h2>

        <form onSubmit={handleSubmit} className="space-y-2">
          <div className="flex flex-col gap-6">
            <div className="relative">
              <FiMail
                strokeWidth={2}
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-brand font-extrabold"
              />
              <input
                type="email"
                name="Email"
                value={formData.Email}
                placeholder="Enter your email "
                onChange={handleChange}
                className=" peer w-full pl-11 pr-4 py-2 border-b border-brand/20  bg-transparent focus:outline-none focus:ring-1-b focus:ring-brand/30"
              />
            </div>

            <div className="relative">
              <FiLock
                strokeWidth={2}
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-brand"
              />

              <input
                type={showPassword ? "text" : "password"}
                name="Password"
                value={formData.Password}
                onChange={handleChange}
                required
                className="peer w-full pl-11 pr-11 py-2 border-b border-brand/20 bg-transparent
    focus:outline-none focus:ring-1-b focus:ring-brand/30"
              />

              <label
                className="absolute left-11 top-1/2 -translate-y-1/2 text-gray-400
    transition-all duration-200 ease-in-out pointer-events-none

    peer-focus:top-2
    peer-focus:text-[11px]
    peer-focus:text-brand/45

    peer-valid:top-3
    peer-valid:text-[11px]
    peer-valid:text-brand/45"
              >
                Password
              </label>

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 hover:scale-105 transition duration-300 text-brand/80"
              >
                {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <span className="text-sm text-brand cursor-pointer hover:underline">
              Forgot password?
            </span>
          </div>
          <div className="flex pt-4 items-center justify-center">
            <motion.button
              whileTap={{ scale: 1.06 }}
              className=" w-full py-3 rounded-sm  bg-brand text-white font-semibold shadow-md hover:opacity-90 transition"
            >
              Login
            </motion.button>
          </div>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">
          Don’t have an account?{" "}
          <NavLink
            to="/register"
            className="text-brand font-medium hover:underline"
          >
            Sign up
          </NavLink>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
