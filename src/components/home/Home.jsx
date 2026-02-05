import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { FiLogIn, FiUserPlus, FiGrid } from "react-icons/fi";

import {
  fadeDown,
  fadeUp,
  cardFadeUp,
  fadeIn,
} from "../../data/motionVariants";
import { UserPlus, LogIn, LayoutDashboard, LogOut } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen ">
      {/* HERO SECTION */}

      <section className="relative py-16 px-4 overflow-hidden">
        <div className="absolute top-20 -right-40 w-96 h-96 bg-brand/5 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT CONTENT */}
          <div className="text-center md:text-left">
            <motion.h1
              variants={fadeDown}
              initial="hidden"
              animate="visible"
              className="HeadingH1"
            >
              User Management System
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className=" bg-clip-text text-transparent bg-gradient-to-r text-[17px] from-gray-500 to-gray-400 font-semibold mt-2"
            >
              A secure and modern authentication system built with React,
              featuring login, registration,{" "}
              <span className="text-brand">protected routes</span> , and a user
              dashboard.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mt-8 flex gap-4 justify-center md:justify-start"
            >
              <NavLink
                to="/login"
                className="px-6 py-3 bg-brand text-white rounded shadow-lg hover:scale-105 transition"
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                className="px-6 py-3 border border-brand text-brand  hover:text-white rounded hover:bg-brand transition"
              >
                Register
              </NavLink>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, rotateY: -15, rotateX: 10 }}
            animate={{ opacity: 1, rotateY: 0, rotateX: 0 }}
            transition={{ duration: 0.8 }}
            className="perspective"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="bg-white   border  border-gray-300/20 rounded-3xl shadow-lg p-6 max-w-md mx-auto"
            >
              <div className="h-3 w-20 bg-brand/20 rounded mb-4" />
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-4 bg-gray-200 rounded w-5/6" />
                <div className="h-4 bg-gray-200 rounded w-4/6" />
              </div>

              <div className="mt-10 grid grid-cols-3 sm:grid-cols-3 gap-6 max-w-xl mx-auto">
                {/* LOGIN */}
                <motion.div
                  whileHover={{ y: -10, rotateX: 8, rotateY: -8 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="relative group perspective"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-brand/5  to-brand/5 rounded-3xl blur-xl opacity-70" />

                  <div className="relative p-3 w-fit rounded-2xl bg-white  border  border-gray-300/30 shadow flex flex-col items-center justify-center">
                    <div className="w-12 h-12 rounded-xl bg-brand/5   border-brand/10 flex items-center justify-center shadow-xl">
                      <FiLogIn
                        className="text-brand text-xl"
                        style={{ strokeWidth: 2.9 }}
                      />
                    </div>
                  </div>
                </motion.div>

                {/* REGISTER */}
                <motion.div
                  whileHover={{ y: -10, rotateX: 8, rotateY: 8 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="relative group perspective"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl blur-xl opacity-70" />

                  <div className="relative p-3 w-fit rounded-2xl bg-white  shadow  border  border-gray-300/30 flex flex-col items-center justify-center">
                    <div className="w-12 h-12 rounded-xl bg-brand/5   border-brand/10 flex items-center justify-center shadow-xl">
                      <FiUserPlus
                        className="text-brand text-xl"
                        style={{ strokeWidth: 2.9 }}
                      />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -10, rotateX: -8, rotateY: -8 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="relative group perspective"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-400/5 rounded-2xl blur-xl opacity-70" />

                  <div className="relative p-3 w-fit rounded-2xl bg-white border  border-gray-300/30  shadow flex flex-col items-center justify-center">
                    <div className="w-12 h-12 rounded-xl bg-brand/5   border-brand/10 flex items-center justify-center shadow-xl">
                      <FiGrid
                        className="text-brand text-xl"
                        style={{ strokeWidth: 2.9 }}
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className=" mt-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="headingH2 mb-16"
          >
            Key Features
          </motion.h2>

          <div className="grid sm:grid-cols-3 gap-8">
            {features.map((item, index) => (
              <Feature key={item.title} {...item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className=" py-14 mt-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.h2
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="headingH2 mb-14"
          >
            How It Works
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <Step key={i} {...step} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const features = [
  {
    icon: <ShieldCheck size={36} />,
    title: "Secure Authentication",
    text: "User login and registration with protected routes.",
  },
  {
    icon: <LayoutDashboard size={36} />,
    title: "User Dashboard",
    text: "Personalized dashboard accessible only after login.",
  },
  {
    icon: <LogIn size={36} />,
    title: "Session Management",
    text: "Login, logout, and route protection handled securely.",
  },
];

const steps = [
  {
    icon: <UserPlus size={26} />,
    title: "Create Account",
    text: "Register your account",
  },
  {
    icon: <LogIn size={26} />,
    title: "Secure Login",
    text: "Login securely",
  },
  {
    icon: <LayoutDashboard size={26} />,
    title: "Dashboard Access",
    text: "Access your dashboard",
  },
  {
    icon: <LogOut size={26} />,
    title: "Safe Logout",
    text: "Logout safely",
  },
];

function Feature({ icon, title, text, index }) {
  return (
    <motion.div
      variants={cardFadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      custom={index}
      className="relative group perspective"
    >
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand/20 via-brand/50 to-brand/50 opacity-10 blur-lg   " />

      <div className="relative h-full rounded-3xl bg-white  border border-gray-500/10 p-8 shadow-sm text-center">
        <div className="relative mx-auto mb-6 w-16 h-16">
          <div className="absolute inset-0 rounded-2xl bg-brand/85 blur-md opacity-5 " />
          <div className="relative w-full h-full rounded-2xl bg-white flex items-center justify-center shadow-md group-hover:-translate-y-1 transition duration-200">
            <div className="text-brand scale-110">{icon}</div>
          </div>
        </div>

        <h3 className="font-semibold text-xl mb-3 text-gray-900">{title}</h3>

        <p className=" bg-clip-text text-transparent bg-gradient-to-r from-gray-600 text-sm to-gray-400 font-medium mt-2">
          {text}
        </p>
      </div>
    </motion.div>
  );
}

function Step({ icon, title, text, index }) {
  return (
    <motion.div
      variants={cardFadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      custom={index}
      className="relative group pl-12 pb-10"
    >
      {/* step circle */}
      <div className="absolute  p-10 -left-1 top-2 w-11 h-11 rounded-full bg-white border-2 border-brand border-dotted flex items-center justify-center shadow-sm">
        <div className="text-brand transition-transform duration-300 group-hover:scale-[1.3]">
          {icon}
        </div>
      </div>

      {/* content */}
      <div className="bg-white shadow-xl rounded-lg border-2 border-brand/80 p-6">
        <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600">{text}</p>
      </div>
    </motion.div>
  );
}
