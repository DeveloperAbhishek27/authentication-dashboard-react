import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { FiUser } from "react-icons/fi";
import {
  FaMoneyBillWave,
  FaWallet,
  FaUsers,
  FaChartLine,
} from "react-icons/fa";
import { fadeDown, fadeUp } from "../../data/motionVariants";
import { dashboard } from "../../services/api";
import Loader from "../Alert/Loader";
import { NavLink } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

// Helper to get icon based on key
function getDashboardIcon(key) {
  const lowerKey = key.toLowerCase();
  if (lowerKey.includes("business"))
    return <FaMoneyBillWave className=" text-2xl" />;
  if (lowerKey.includes("investment"))
    return <FaWallet className=" text-2xl" />;
  if (lowerKey.includes("income"))
    return <FaMoneyBillWave className=" text-2xl" />;
  if (lowerKey.includes("member")) return <FaUsers className=" text-2xl" />;
  if (lowerKey.includes("roi")) return <FaChartLine className=" text-2xl" />;
  if (lowerKey.includes("withdrawal"))
    return <FaWallet className=" text-2xl" />;
  return <FaWallet className=" text-2xl" />;
}

const cardColors = [
  "text-teal-400",
  "text-purple-500",
  "text-pink-400",
  "text-yellow-400",
  "text-blue-400",
  "text-green-400",
  "text-green-400",
];
const cardBgColors = [
  "bg-teal-400/10",
  "bg-purple-500/10",
  "bg-pink-400/10",
  "bg-yellow-400/10",
  "bg-blue-400/10",
  "bg-green-400/10",
  "bg-green-400/10",
];
const cardBorderColors = [
  "border-teal-400/40",
  "border-purple-500/40",
  "border-pink-400/40",
  "border-yellow-400/40",
  "border-blue-400/40",
  "border-green-400/40",
  "border-green-400/40",
];

function formatKey(key) {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^ /, "")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2");
}

export default function DashboardHome() {
  const visibleField = [
    "Name",
    "Username",
    "Email",
    "Mobile",
    "JoiningDate",
    "Investment",
  ];

  const { data, isLoading } = useQuery({
    queryKey: ["dashboard"],
    queryFn: dashboard,
  });

  if (isLoading) {
    return <Loader />;
  }

  const profile = data?.ProfileDetail?.[0] || {};
  const dashboardCards = data?.DashboardCards?.[0] || {};
  const walletDetails = data?.WalletBalance?.[0] || {};

  return (
    <>
      <div className=" grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-[300px_1fr] gap-4  ">
        {profile && (
          <motion.div
            variants={fadeDown}
            initial="hidden"
            animate="visible"
            className="relative rounded bg-white 
               border border-gray-200 shadow-md p-6  overflow-hidden"
          >
            <span
              className="absolute -top-24 -right-24 w-72 h-72 
                     bg-gradient-to-br from-brand/40 to-purple-400/40 
                     blur-3xl opacity-60"
            />

            <div
              className="absolute top-1 right-1 z-20
                  text-xs px-4 py-1.5
                "
            >
              {" "}
              <div className="bg-white rounded p-3 shadow-sm">
                <p className="font-bold text-green-600">Active</p>
              </div>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-between text-center">
              {/* Avatar Section */}
              <div className="relative">
                <div className="w-28 h-28 border-2 border-dotted rounded-full p-[5px] bg-gradient-to-tr from-brand to-purple-500">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-5xl font-extrabold text-brand">
                    {profile.Name.charAt(0)}
                  </div>
                </div>

                {/* Online Status */}
                <span className="absolute top-2 right-2 w-4 h-4 bg-green-500 border-2 border-white rounded-full " />
              </div>

              {/* Name */}
              <h3 className="text-xl  mt-5 font-bold text-gray-900">
                {profile.Name}
              </h3>

              {/* Email */}
              <p className=" mt-2 text-gray-400  text-lg break-all">
                {profile.Email}
              </p>

              {/* Action Button */}
              <NavLink
                to="/dashboard/profile"
                className="mt-8 w-full bg-brand text-white text-lg font-semibold py-3 rounded shadow-md
               hover:bg-brand/90 hover:-translate-y-1 transition-all duration-300"
              >
                Edit Profile
              </NavLink>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-4">
          {Object.entries(dashboardCards).map(([key, value], index) => (
            <Tilt key={index} tiltMaxAngleX={8} tiltMaxAngleY={8}>
              <motion.div
                variants={fadeDown}
                initial="hidden"
                animate="visible"
                custom={index}
                className={`flex items-center  gap-4 sm:gap-2 lg:gap-6 p-4 sm:p-2 h-full md:p-5 rounded shadow-md border border-gray-300  group  bg-white`}
              >
                <div
                  className={` ${cardBgColors[index % cardBgColors.length]} border-dotted ${cardColors[index % cardColors.length]} group-hover:rotate-12 transition-transform duration-300 p-4 sm:p-3 lg:p-4 shadow   ${cardBorderColors[index % cardBorderColors.length]}
    border-[2px] rounded-full flex items-center justify-center`}
                >
                  {getDashboardIcon(key)}
                </div>
                <div>
                  <p className="text-gray-600 text-xs sm:text-sm font-medium">
                    {formatKey(key)}
                  </p>
                  <p className=" sm:text-xl lg:text-2xl font-bold text-gray-800">
                    {value}
                  </p>
                </div>
              </motion.div>
            </Tilt>
          ))}
        </div>
      </div>

      {/* Profile Section */}
      <div className=" p-4  bg-white  rounded shadow-sm border border-gray-200">
        <div className="flex items-center gap-3 mb-6">
          <span className="p-3 rounded bg-white shadow text-brand">
            <FiUser className="text-2xl" />
          </span>
          <h2 className="profileH1">User Profile</h2>
        </div>
        {profile && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Object.entries(profile)
              .filter(([key]) => visibleField.includes(key))
              .map(([key, value], index) => (
                <Tilt
                  key={index}
                  tiltMaxAngleX={6}
                  tiltMaxAngleY={6}
                  scale={1.01}
                  transitionSpeed={700}
                  glareEnable={false}
                >
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={index}
                    className="group rounded border 
                       bg-gradient-to-br from-gray-50 to-gray-200
                       p-5 shadow-sm transition-all duration-300
                       hover:shadow-md"
                  >
                    <p
                      className="text-[11px] font-semibold tracking-wide 
                          text-gray-400 uppercase mb-1"
                    >
                      {formatKey(key)}
                    </p>

                    <p
                      className="text-base font-medium text-gray-700 
                          group-hover:text-gray-900 transition"
                    >
                      {value || "—"}
                    </p>
                  </motion.div>
                </Tilt>
              ))}
          </div>
        )}
      </div>

      {/* Wallet Details */}
      <div className=" ">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Object.entries(walletDetails).map(([key, value], index) => (
            <Tilt
              key={index}
              tiltMaxAngleX={4}
              tiltMaxAngleY={4}
              scale={1.02}
              transitionSpeed={800}
              glareEnable={false}
            >
              <motion.div
                variants={fadeDown}
                initial="hidden"
                animate="visible"
                custom={index}
                className={`flex items-center gap-4 p-5 bg-white  rounded shadow-sm border border-gray-200 `}
              >
                <div
                  className={`
            ${cardColors[index % 2]}
            ${cardBgColors[index % 2]}
            ${cardBorderColors[index % 2]}
            p-4 rounded-full
            border-2 border-dashed
            shadow
            flex items-center justify-center
            transition-transform duration-300
            group-hover:rotate-12
          `}
                >
                  {getDashboardIcon(key)}
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-medium uppercase">
                    {formatKey(key)}
                  </p>
                  <p className="text-2xl font-bold text-gray-800">{value}</p>
                </div>
              </motion.div>
            </Tilt>
          ))}
        </div>
      </div>
    </>
  );
}
