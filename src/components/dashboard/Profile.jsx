import React, { useEffect, useState } from "react";
import { dashboard, updateProfile } from "../../services/api";
import Loader from "../../components/Alert/Loader";
import { showToast } from "../Alert/Toast";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiPhone, FiCalendar } from "react-icons/fi";
import { fadeDown } from "../../data/motionVariants";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export default function Profile() {
  const queryClient = useQueryClient();
  const [name, setName] = useState("");

  const { data: dashboardRes, isLoading: dashboardLoading } = useQuery({
    queryKey: ["dashboard"],
    queryFn: dashboard,
  });
  const profile = dashboardRes?.ProfileDetail?.[0] || {};

  const { mutate, isPending } = useMutation({
    mutationFn: updateProfile,

    onSuccess: () => {
      showToast.success("Profile updated successfully");
      queryClient.invalidateQueries(["dashboard"]);
    },

    onError: () => {
      showToast.error("Update failed");
    },
  });
  useEffect(() => {
    if (profile?.Name) {
      setName(profile.Name);
    }
  }, [profile?.Name]);
  const handleUpdate = () => {
    mutate({ Name: name });
  };

  if (dashboardLoading) return <Loader />;

  const readFields = [
    { label: "Username", value: profile.Username, icon: <FiUser /> },
    { label: "Email", value: profile.Email, icon: <FiMail /> },
    { label: "Mobile", value: profile.Mobile, icon: <FiPhone /> },
    { label: "Joining Date", value: profile.JoiningDate, icon: <FiCalendar /> },
    { label: "Status", value: profile.DateOfActivation, icon: <FiCalendar /> },
  ];

  return (
    <div className="flex justify-center  px-4">
      <motion.div
        variants={fadeDown}
        initial="hidden"
        animate="visible"
        className="w-full max-w-xl bg-white rounded shadow-sm border border-gray-200 p-6"
      >
        <motion.h2
          variants={fadeDown}
          initial="hidden"
          animate="visible"
          className="profileH1 relative  text-center p-3  font-bold"
        >
          My Profile
          <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand/60 to-transparent"></span>
        </motion.h2>

        <div className="space-y-4 my-6">
          {readFields.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-4 bg-gray-100 dark:bg-gray-800 rounded"
            >
              <div className="text-brand w-10 h-10  bg-white shadow-sm  rounded-xl flex items-center justify-center">
                {item.icon}
              </div>
              <div>
                <p className="text-xs uppercase text-gray-500">{item.label}</p>
                <p className="font-semibold text-gray-800 dark:text-gray-200">
                  {item.value || "—"}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-6">
          <label className="text-sm font-semibold text-gray-600 dark:text-gray-300">
            Full Name
          </label>
          <div className="relative mt-2">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-brand">
              <FiUser />
            </div>
            <input
              value={name}
              maxLength={16}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="w-full pl-10 pr-4 py-3 border-b-2 border-gray-300 dark:border-gray-700 focus:border-brand outline-none  bg-transparent text-gray-800 dark:text-gray-200 font-semibold"
            />
          </div>
        </div>

        <button
          onClick={handleUpdate}
          disabled={isPending}
          className="w-full py-3 bg-brand text-white font-bold rounded hover:opacity-90 transition"
        >
          {isPending ? "Saving..." : "Save"}
        </button>
      </motion.div>
    </div>
  );
}
