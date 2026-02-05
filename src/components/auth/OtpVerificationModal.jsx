import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCopy, FiCheck, FiShield } from "react-icons/fi";
import { showToast } from "../Alert/Toast";
import { verifyOtpApi } from "../../services/api";
import { NavLink, useNavigate } from "react-router-dom";

export default function OtpVerificationModal({ otp, onClose, onSuccess }) {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (otp) setVisible(true);
  }, [otp]);

  const copyOtp = async () => {
    try {
      await navigator.clipboard.writeText(otp);
      setCopied(true);
      showToast.success("OTP copied");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      showToast.error("Failed to copy OTP");
    }
  };

  const verifyOtp = async () => {
    if (!enteredOtp) {
      showToast.warning("Please enter OTP");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        OTP: enteredOtp,
      };

      const res = await verifyOtpApi({
        OTP: enteredOtp,
      });
      console.log("OTP PAYLOAD:", {
        OTP: enteredOtp,
      });
      if (res?.data == "success") {
        showToast.success(res.message || "OTP verified successfully");
        onSuccess?.();
        onClose?.();
        setVisible(false);
        setEnteredOtp("");
        navigate("/login");
      } else {
        showToast.error(res.message || "Invalid OTP");
      }
    } catch (error) {
      showToast.error(
        error?.response?.data?.message || "OTP verification failed",
      );
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (otp) {
      setVisible(true);
      setEnteredOtp("");
    }
  }, [otp]);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="     grid sm:grid-cols-1 md:grid-cols-2 fixed inset-0 z-50  place-items-center bg-black/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="absolute inset-0 bg-gradient-to-bl from-black/70 via-brand to-black/30 pointer-events-none"></div>

        <motion.div
          initial="hidden"
          animate="visible"
          className="relative z-10 w-full h-full  hidden md:flex sm:items-center items-end  md:pt-0 sm:pt-20"
        >
          <h1
            className=" max-w-xl lg:pl-14 mx-auto font-extralight  md:text-left text-center tracking-tight
                             text-transparent bg-clip-text
                             bg-gradient-to-r from-white via-gray-200 to-[#ffffff]
                              text-4xl sm:text-5xl md:text-5xl lg:text-6xl "
          >
            <span className="leading-[1.2] block pb-3">
              We care <br /> about your account security.
            </span>
          </h1>
        </motion.div>
        <motion.div
          className="relative w-full max-w-md p-8 rounded bg-white shadow space-y-4"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
        >
          {/* Close */}
          <button
            onClick={() => {
              setVisible(false);
              onClose?.();
            }}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
          >
            ✕
          </button>

          {/* Header */}
          <div className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 flex items-center justify-center rounded bg-brand/5 border border-brand/30">
              <FiShield className="text-brand text-2xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">
              OTP Verification
            </h3>
          </div>

          {/* OTP Display */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <input
                readOnly
                value={otp}
                className="flex-1 px-4 py-3 rounded border border-brand/30 text-center text-xl tracking-widest font-bold"
              />

              <button
                onClick={copyOtp}
                className="p-4 rounded border border-brand/30 hover:bg-brand/10 transition"
              >
                {copied ? (
                  <FiCheck className="text-green-600 text-xl" />
                ) : (
                  <FiCopy className="text-brand text-xl" />
                )}
              </button>
            </div>
          </div>

          {/* Enter OTP */}
          <input
            type="text"
            inputMode="numeric"
            maxLength={8}
            value={enteredOtp}
            onChange={(e) => setEnteredOtp(e.target.value.replace(/\D/g, ""))}
            placeholder="••••••"
            className="w-full px-4 py-3 text-center text-2xl tracking-widest font-bold rounded border border-brand/30 focus:outline-none focus:ring-2 focus:ring-brand/40"
          />

          {/* Verify */}
          <button
            onClick={verifyOtp}
            disabled={loading}
            className="w-full py-3 rounded bg-brand text-white font-bold text-lg hover:bg-brand/90 disabled:opacity-60"
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
