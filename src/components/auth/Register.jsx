import { useState } from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import {
  FiEye,
  FiEyeOff,
  FiGlobe,
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
} from "react-icons/fi";
import { fadeDown, cardFadeUp } from "../../data/motionVariants";
import { getCountryList, registerUser } from "../../services/api";
import OtpVerificationModal from "./OtpVerificationModal";
import { showToast } from "../Alert/Toast";
import { useQuery } from "@tanstack/react-query";
import Loader from "../Alert/Loader";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");
  const [otp, setOtp] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    country: "",
    phone: "",
  });

  // Fetch countries
  const {
    data: countries = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["Country"],
    queryFn: getCountryList,
    select: ({ DataList = [] }) => DataList,
  });

  const filteredCountries = countries.filter((c) =>
    c.COUNTRYNAME.toLowerCase().includes(search.toLowerCase()),
  );

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      country: "",
      phone: "",
    });
    setSelectedCountry(null);
    setOtp("");
    setSuccessMsg("");
  };

  const validateForm = () => {
    if (!formData.name) return "Please Enter Your Full Name";
    if (!formData.email) return "Please Enter Your Email";
    if (!selectedCountry) return "Please select country";
    if (!formData.phone) return "Please enter phone number";
    if (!/^\d+$/.test(formData.phone)) return "Phone must be digits only";
    if (formData.phone.length < 10) return "Phone must be at least 10 digits";
    if (formData.password.length < 6) return "Password too short";
    if (formData.password !== formData.confirmPassword)
      return "Passwords do not match";
    return null;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const error = validateForm();
    if (error) {
      showToast.warning(error);
      return;
    }

    try {
      setLoading(true);
      const payload = {
        Name: formData.name,
        Email: formData.email,
        Password: formData.password,
        Mobile: formData.phone,
        Country: formData.country,
      };

      const res = await registerUser(payload);

      if (typeof res?.data === "string") {
        const [status, otpValue] = res.data.split("^");
        setOtp(otpValue);
        showToast[status === "success" ? "success" : "warning"](status);
        return;
      }
    } catch (error) {
      console.error("Register error", error);
      showToast.error(error?.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) return <Loader />;
  if (isError) return <>Error loading countries</>;

  const isFormValid =
    formData.name &&
    formData.email &&
    formData.password &&
    formData.confirmPassword &&
    selectedCountry &&
    formData.phone;

  return (
    <>
      <div
        className="min-h-screen px-6 sm:p-8 lg:px-14 grid sm:grid-cols-1 md:grid-cols-2 place-items-center relative gap-6 bg-cover bg-center"
        style={{ backgroundImage: "url('/registration.webp')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-brand/90 to-black pointer-events-none"></div>

        {/* Hero */}
        <motion.div
          variants={cardFadeUp}
          initial="hidden"
          animate="visible"
          className="relative z-10 w-full h-full flex sm:items-center items-end md:pt-0 sm:pt-20"
        >
          <div className="absolute top-20 hidden md:block z-20">
            <NavLink
              to="/"
              className="group flex items-center gap-3 transition-all duration-300"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white text-white text-sm font-bold shadow-lg group-hover:scale-110 transition">
                ⚡
              </span>
              <span className="text-white font-semibold tracking-wide text-sm md:text-base">
                User System
              </span>
            </NavLink>
          </div>

          <h1 className="max-w-xl mx-auto font-extralight md:text-left text-center tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-white text-4xl sm:text-5xl md:text-5xl lg:text-6xl">
            <span className="leading-[1.2] block pb-3">
              Welcome, <br />
              Looks like you're new here!
            </span>
          </h1>
        </motion.div>

        {/* Register Form */}
        <motion.div
          variants={fadeDown}
          initial="hidden"
          animate="visible"
          className="relative z-10 w-full max-w-lg mx-auto bg-white border border-white/30 p-8 rounded-md shadow"
        >
          <h2 className="headingH2 font-bold mb-3">Create Account</h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Name */}
            <div className="relative">
              <FiUser
                className="absolute left-4 top-1/2 -translate-y-1/2 text-brand"
                size={16}
              />
              <input
                type="text"
                name="name"
                value={formData.name}
                placeholder="Full Name"
                onChange={handleChange}
                className="peer w-full pl-11 pr-11 py-2 border-b border-brand/20 bg-transparent focus:outline-none focus:ring-1-b focus:ring-brand/30"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <FiMail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-brand"
                size={16}
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                placeholder="Email Address"
                onChange={handleChange}
                className="peer w-full pl-11 pr-11 py-2 border-b border-brand/20 bg-transparent focus:outline-none focus:ring-1-b focus:ring-brand/30"
              />
            </div>

            {/* Country & Phone */}
            <div className="grid sm:grid-cols-1 gap-4">
              {/* Country Dropdown */}
              <div className="relative w-full">
                <div
                  onClick={() => setOpen(!open)}
                  className={`w-full px-4 py-1 border-b bg cursor-pointer flex justify-between items-center transition-all duration-300 ${
                    open
                      ? "border-brand/20 ring-1-b ring-brand/10"
                      : "border-brand/20 hover:border-brand/20 bg-transparent focus:ring-brand/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {selectedCountry ? (
                      <>
                        <div className="w-10 h-8 flex items-center justify-center bg-gradient-to-br from-brand/70 to-brand/80 rounded shadow">
                          <span className="text-white font-bold text-sm">
                            +{selectedCountry.ISDCODE}
                          </span>
                        </div>
                        <span className="font-semibold text-gray-900">
                          {selectedCountry.COUNTRYNAME}
                        </span>
                      </>
                    ) : (
                      <div className="flex items-center justify-start gap-2">
                        <FiGlobe className="text-brand/80 w-4 h-4" />
                        <span className="text-gray-400">Select Country</span>
                      </div>
                    )}
                  </div>

                  <div
                    className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                  >
                    <svg
                      className="w-5 h-5 text-brand/80"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>

                {/* Dropdown Options */}
                {open && (
                  <motion.div
                    initial={{ opacity: 0, y: -12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    className="absolute z-10 mt-2 w-full bg-white border border-brand/30 rounded shadow overflow-hidden"
                  >
                    <div className="px-2 py-2">
                      <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search country..."
                        className="w-full px-3 py-2 border-b mb-2 focus:outline-none"
                      />
                      <div className="max-h-56 overflow-y-auto">
                        {filteredCountries.map((country) => (
                          <div
                            key={country.CID}
                            onClick={() => {
                              setSelectedCountry(country);
                              setFormData({
                                ...formData,
                                country: country.CID,
                              });
                              setOpen(false);
                            }}
                            className={`px-4 py-2 flex items-center gap-3 hover:bg-brand/5 rounded cursor-pointer transition-colors ${
                              selectedCountry?.CID === country.CID
                                ? "bg-brand/10"
                                : ""
                            }`}
                          >
                            <div className="w-10 h-10 flex items-center justify-center bg-brand/10 border border-brand/30 rounded shadow-sm">
                              <span className="text-brand font-semibold">
                                {country.CURRENCYSYMBOL}
                              </span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <span className="font-semibold text-gray-900 truncate">
                                {country.COUNTRYNAME}
                              </span>
                              <div className="text-xs text-gray-500 mt-1">
                                Code: +{country.ISDCODE}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Phone */}
              <div className="relative">
                <FiPhone
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-brand"
                  size={16}
                />
                <input
                  type="tel"
                  name="phone"
                  inputMode="numeric"
                  value={formData.phone}
                  placeholder="Phone Number"
                  maxLength={10}
                  onChange={handleChange}
                  onKeyDown={(e) => {
                    if (
                      !/[0-9]/.test(e.key) &&
                      e.key !== "Backspace" &&
                      e.key !== "Delete"
                    )
                      e.preventDefault();
                  }}
                  className="peer w-full pl-11 pr-11 py-2 border-b border-brand/20 bg-transparent focus:outline-none focus:ring-1-b focus:ring-brand/30"
                />
              </div>
            </div>

            {/* Passwords */}
            <div className="grid sm:grid-cols-2 gap-4">
              {/* Password */}
              <div className="relative">
                <FiLock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-brand"
                  size={16}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="peer w-full pl-11 pr-11 py-2 border-b border-brand/20 bg-transparent focus:outline-none focus:ring-1-b focus:ring-brand/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 hover:scale-105 transition duration-300 text-brand/80"
                >
                  {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <FiLock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-brand"
                  size={16}
                />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="peer w-full pl-11 pr-11 py-2 border-b border-brand/20 bg-transparent focus:outline-none focus:ring-1-b focus:ring-brand/30"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 hover:scale-105 transition duration-300 text-brand/80"
                >
                  {showConfirmPassword ? (
                    <FiEyeOff size={16} />
                  ) : (
                    <FiEye size={16} />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <div className="flex pt-6 items-center justify-center">
              <motion.button
                whileTap={{ scale: 1.06 }}
                type="submit"
                className="w-full bg-brand text-white font-bold py-3 rounded hover:bg-brand/80 transition disabled:opacity-50"
              >
                {loading ? "Creating Account..." : "Register"}
              </motion.button>
            </div>
          </form>

          <p className="text-center text-sm mt-6 text-gray-600">
            Already have an account?{" "}
            <NavLink
              to="/login"
              className="text-brand font-medium hover:underline"
            >
              Login
            </NavLink>
          </p>
        </motion.div>

        {/* OTP Modal */}
        <OtpVerificationModal
          successMsg={successMsg}
          otp={otp}
          onClose={() => setOtp("")}
          onSuccess={resetForm}
        />
      </div>
    </>
  );
}
