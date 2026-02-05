import React, { useRef, useEffect, useState } from "react";
import { FiLogOut, FiTrendingUp, FiBox } from "react-icons/fi";
import { NavLink, useNavigate } from "react-router-dom";
import { FiBell } from "react-icons/fi";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FiHome, FiUser } from "react-icons/fi";
import { motion } from "framer-motion";
import { dashboard } from "../../services/api";
import { FiDollarSign } from "react-icons/fi";

import {
  fadeDown,
  fadeDownProfile,
  sidebarFadeIn,
} from "../../data/motionVariants";
import { Outlet } from "react-router-dom";
import { RiMenuFoldFill } from "react-icons/ri";
import CalendarPopup from "../pages/CalendarPage";
import useOutsideClick from "../pages/useOutsideClick";
import { useQuery } from "@tanstack/react-query";
import Loader from "../Alert/Loader";

export default function Dashboard() {
  const [openprofile, setOpenprofile] = useState(false);
  const [open, setOpen] = useState(false);

  const [openCalendar, setOpenCalendar] = useState(false);
  const [date, setDate] = useState(new Date());
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    return window.innerWidth >= 1024;
  });
  //  outsideclick {
  const calendarRef = useRef(null);
  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  useOutsideClick(calendarRef, () => setOpenCalendar(false));
  useOutsideClick(notificationRef, () => setOpen(false));
  useOutsideClick(profileRef, () => setOpenprofile(false));

  // }

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  //  logout from localStorage

  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  //  call function API

  const {
    data: profile,
    isLoading: profileShowLoading,
    isError,
  } = useQuery({
    queryKey: ["profile"],
    queryFn: dashboard,
    select: (data) => data?.ProfileDetail?.[0],
  });

  if (profileShowLoading) return <Loader />;
  if (isError) return <p className="text-red-500">Failed to load profile</p>;

  const menuItems = [
    {
      icon: <FiHome className="text-brand" />,
      label: "Dashboard",
      path: "/dashboard",
    },
    {
      icon: <FiUser className="text-brand" />,
      label: "My Profile",
      path: "/dashboard/profile",
    },
    {
      icon: <FiDollarSign className="text-brand" />,
      label: "Withdrawal Detail",
      path: "/dashboard/withdrawaldetail",
    },
    {
      icon: <FiTrendingUp className="text-brand" />,
      label: "Deposit History",
      path: "/dashboard/deposithistory",
    },
    {
      icon: <FiBox className="text-brand" />,
      label: "Get Packages",
      path: "/dashboard/packages",
    },
  ];

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <motion.aside
        variants={sidebarFadeIn}
        initial="hidden"
        animate={sidebarOpen ? "visible" : "hidden"}
        custom={0}
        className="fixed top-0 left-0 h-screen w-64 z-50 
  bg-white border-r border-brand/30 flex flex-col"
      >
        <div className=" lg:hidden flex items-center justify-between p-6 border-b border-gray-200">
          <button
            onClick={() => setSidebarOpen(false)}
            className=" p-2 rounded-lg hover:bg-brand/5 border border-brand/20"
          >
            <RiMenuFoldFill className="w-5 h-5 text-brand" />
          </button>
        </div>

        {/* Profile */}
        {profile && (
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-brand to-brand/90 text-white flex items-center justify-center font-bold text-lg">
                {profile.Name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{profile.Name}</p>
                <p className="text-sm text-gray-500">{profile.Username}</p>
              </div>
            </div>
          </div>
        )}

        <nav className="p-4 flex-1 overflow-y-auto">
          <ul className="space-y-4">
            {menuItems.map((item, idx) => (
              <li key={idx}>
                <NavLink
                  to={item.path}
                  end={item.path === "/dashboard"}
                  className={({ isActive }) =>
                    `relative group overflow-hidden rounded mx-1 flex items-center gap-3 px-4 py-3
     transition-all duration-300
     ${
       isActive
         ? "bg-brand/5 text-brand font-semibold shadow"
         : "text-gray-700 hover:text-brand"
     }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {!isActive && (
                        <div
                          className="
            absolute inset-0
            bg-gradient-to-r from-brand/10 via-brand/5 to-transparent
            transform scale-x-0 origin-left
            group-hover:scale-x-100
            transition-transform duration-300 ease-out
            rounded
            z-0
          "
                        />
                      )}

                      <span className="relative z-10 text-lg p-1.5 rounded-md bg-gray-50 shadow transition-colors">
                        {item.icon}
                      </span>

                      {sidebarOpen && (
                        <span className="relative z-10 font-medium">
                          {item.label}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-6 border-t   mt-auto border-brand/50">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded  border border-red-300 hover:text-white text-red-600 font-medium hover:bg-red-600 transition"
          >
            <FiLogOut />
            Logout
          </button>
        </div>
      </motion.aside>

      <motion.div
        variants={fadeDown}
        initial="hidden"
        animate="visible"
        className={`flex-1 flex flex-col transition-all duration-300
    ${sidebarOpen ? "md:ml-[256px]" : "md:ml-0"}
  `}
      >
        <header className="sticky top-0 z-40 bg-white border-b border-gray-200 flex justify-between items-center px-6 py-4 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hover:scale-105 transition-transform duration-200"
            >
              <RiMenuFoldFill className="w-8 h-7 text-brand" />
            </button>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative" ref={calendarRef}>
              <button
                onClick={() => setOpenCalendar(!openCalendar)}
                className="relative p-2.5 rounded-full bg-white shadow-md border border-indigo-500/10 
               hover:scale-105 transition"
              >
                <FaRegCalendarAlt className="w-5 h-5 text-brand" />
              </button>
              {openCalendar && <CalendarPopup date={date} setDate={setDate} />}
            </div>

            <div className="relative" ref={notificationRef}>
              <button
                onClick={() => setOpen(!open)}
                className="relative p-2.5 rounded-full hover:scale-105 transition-transform duration-300 bg-white shadow-md border border-brand/10 "
              >
                <FiBell className="w-5 h-5 text-brand" />
                <span className="absolute -top-0 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {open && (
                <motion.div
                  variants={fadeDownProfile}
                  initial="hidden"
                  animate="visible"
                  className="absolute -right-4 mt-5 w-56 bg-white border border-gray-200 rounded-lg shadow-2xl z-50"
                >
                  <div className="px-4 py-4 text-sm text-gray-700 text-center">
                    No notification here
                  </div>
                </motion.div>
              )}
            </div>

            <div className=" relative" ref={profileRef}>
              {profile && (
                <div
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() => setOpenprofile(!openprofile)}
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-brand to-brand/90 text-white flex items-center justify-center font-bold">
                    {profile.Name.charAt(0)}
                  </div>

                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium text-gray-900">
                      {profile.Name}
                    </p>
                  </div>
                </div>
              )}
              {openprofile && (
                <motion.div
                  variants={fadeDownProfile}
                  initial="hidden"
                  animate="visible"
                  className="absolute right-0 mt-6 w-60 bg-white border border-gray-200 rounded shadow-xl z-50 overflow-hidden"
                >
                  <div className="px-3 py-3 ">
                    <NavLink
                      to="/dashboard/profile"
                      onClick={() => setOpenprofile(false)}
                      className="flex items-center gap-3 px-5 py-4 text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
                    >
                      <FiUser className="w-4 h-4 text-brand" />
                      My Profile
                    </NavLink>

                    <div className="h-px bg-gray-200"></div>

                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-5 py-4 text-sm font-medium text-red-600 hover:bg-red-50 transition"
                    >
                      <FiLogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </header>

        <main className="p-4 overflow-y-auto flex-1 space-y-4 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-100">
          <Outlet />
        </main>
      </motion.div>
    </div>
  );
}
