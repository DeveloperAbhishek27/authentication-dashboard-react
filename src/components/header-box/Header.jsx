import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Bars3Icon,
  XMarkIcon,
  UserIcon,
  ArrowRightOnRectangleIcon,
  HomeIcon,
  ChartBarIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);

    const authStatus = localStorage.getItem("isAuth");
    setIsLoggedIn(!!authStatus);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleStorageChange = () => {
      setIsLoggedIn(!!localStorage.getItem("isAuth"));
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const logout = () => {
    localStorage.removeItem("isAuth");
    setIsLoggedIn(false);
    setMobileMenuOpen(false);
    navigate("/login");
  };

  const navItems = isLoggedIn
    ? [
        { to: "/", label: "Home", icon: <HomeIcon className="w-4 h-4" /> },
        {
          to: "/dashboard",
          label: "Dashboard",
          icon: <ChartBarIcon className="w-4 h-4" />,
        },
        {
          to: "/profile",
          label: "Profile",
          icon: <UserIcon className="w-4 h-4" />,
        },
        {
          to: "/settings",
          label: "Settings",
          icon: <Cog6ToothIcon className="w-4 h-4" />,
        },
      ]
    : [
        { to: "/", label: "Home", icon: <HomeIcon className="w-4 h-4" /> },
        {
          to: "/login",
          label: "Login",
          icon: <ArrowRightOnRectangleIcon className="w-4 h-4" />,
        },
        {
          to: "/register",
          label: "Register",
          icon: <UserIcon className="w-4 h-4" />,
        },
      ];

  return (
    <>
      {/* Main Header */}
      <header
        className={`fixed top-0    left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-white    py-5" : "bg-white py-5"
        }`}
      >
        {scrolled && (
          <div className="absolute left-0 bottom-0 w-full h-[1.5px] bg-gradient-to-l from-transparent via-brand/60 to-transparent" />
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2"
            >
              <NavLink
                to="/"
                className="relative group"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-white border border-gray-200 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow duration-300">
                      <div
                        className={`w-6 h-6 rounded-md bg-brand-gradient  transition-all duration-500 ${
                          isHovered ? "rotate-90" : ""
                        }`}
                      />
                    </div>
                    {isHovered && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -inset-1 bg-brand-gradient  rounded-lg blur opacity-5"
                      />
                    )}
                  </div>

                  {/* Text */}
                  <div className="flex flex-col relative">
                    <h1 className=" bg-brand-gradient bg-clip-text text-transparent text-xl font-bold text-gray-900">
                      User System
                    </h1>
                    <div className=" absolute  left-0 -bottom-1 w-full   h-[1px] bg-gradient-to-l from-transparent via-brand to-transparent" />
                  </div>
                </div>
              </NavLink>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center space-x-2 px-4 py-2.5  transition-all duration-300 ${
                        isActive
                          ? " text-brand border-b-2 border-brand/60"
                          : "text-gray-600 hover:text-brand "
                      }`
                    }
                  >
                    {item.icon}
                    <span className="font-medium text-sm">{item.label}</span>
                  </NavLink>
                </motion.div>
              ))}

              {/* Special Actions */}
              {isLoggedIn && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="ml-4"
                >
                  <button
                    onClick={logout}
                    className="flex items-center space-x-2 px-5 py-2.5 rounded-lg border border-red-200 bg-white hover:bg-red-50 text-red-600 hover:text-red-700 hover:border-red-300 transition-all duration-300"
                  >
                    <ArrowRightOnRectangleIcon className="w-4 h-4" />
                    <span className="font-medium text-sm">Logout</span>
                  </button>
                </motion.div>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden relative w-11 h-11 flex items-center justify-center rounded-2xl bg-brand/5 border border-brand/10 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <motion.span
                animate={
                  mobileMenuOpen ? { rotate: 45, y: 2 } : { rotate: 0, y: -6 }
                }
                className="absolute w-6 h-[2px] bg-brand rounded-full"
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="absolute w-6 h-[2px] bg-brand rounded-full"
              />
              <motion.span
                animate={
                  mobileMenuOpen ? { rotate: -45, y: -2 } : { rotate: 0, y: 6 }
                }
                className="absolute w-6 h-[2px] bg-brand rounded-full"
              />
            </motion.button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[999] lg:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 right-0 w-full max-w-sm bg-white z-[1000] lg:hidden"
            >
              <div className="h-full flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-white border border-gray-200 rounded-lg flex items-center justify-center shadow-sm">
                      <div className="w-5 h-5 bg-brand-gradient rounded-md" />
                    </div>
                    <h3 className="font-bold text-lg bg-brand-gradient bg-clip-text text-transparent">
                      User System
                    </h3>
                  </div>

                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-lg hover:bg-gray-100"
                  >
                    <XMarkIcon className="w-5 h-5 text-gray-700" />
                  </button>
                </div>

                {/* Nav Links */}
                <div className="flex-1 px-6 pt-6 space-y-1">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 py-4 border-b text-sm font-medium transition-all
                  ${
                    isActive
                      ? "text-brand border-brand"
                      : "text-gray-600 border-transparent hover:text-brand"
                  }`
                      }
                    >
                      {item.icon}
                      {item.label}
                    </NavLink>
                  ))}

                  {/* Logout */}
                  {isLoggedIn && (
                    <button
                      onClick={logout}
                      className="w-full mt-6 py-3 border border-red-200 rounded-lg text-red-600 hover:bg-red-50 transition"
                    >
                      Logout
                    </button>
                  )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t text-center text-xs text-gray-500">
                  © {new Date().getFullYear()} UserSystem
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div className="h-20" />
    </>
  );
}
