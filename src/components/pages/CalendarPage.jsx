import React from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { motion } from "framer-motion";
import "./calendar.css";
import { fadeDownProfile } from "../../data/motionVariants";

export default function CalendarPopup({ date, setDate }) {
  return (
    <motion.div
      variants={fadeDownProfile}
      initial="hidden"
      animate="visible"
      className="absolute   mx-auto -right-28 sm:right-0 mt-8  shadow  p-2 bg-gradient-to-br from-brand  via-blue-600 to-blue-800 rounded-3xl z-50"
    >
      <Calendar onChange={setDate} value={date} className="rounded" />
    </motion.div>
  );
}
