import React from "react";
import { motion } from "framer-motion";

const Loader = ({ size = 40, message = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px]">
      {/* Animated dots */}
      <div className="flex space-x-2 mb-4">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="w-4 h-4 bg-brand rounded-full"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.2 }}
          />
        ))}
      </div>
      <p className="text-gray-500 text-sm">{message}</p>
    </div>
  );
};

export default Loader;
