import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { depositHistory } from "../../services/api";
import {
  FiCalendar,
  FiDollarSign,
  FiCreditCard,
  FiHash,
  FiCheckCircle,
  FiUser,
  FiMail,
  FiPhone,
} from "react-icons/fi";
import Loader from "../Alert/Loader";
import { fadeDown } from "../../data/motionVariants";

const fieldIcons = {
  DATE: FiCalendar,
  AMOUNT: FiDollarSign,
  METHOD: FiCreditCard,
  TRANSACTIONID: FiHash,
  STATUS: FiCheckCircle,
  USERNAME: FiUser,
  EMAILID: FiMail,
  MOBILE: FiPhone,
};
const allowedFields = ["DATE", "AMOUNT", "TRANSACTIONID", "METHOD", "STATUS"];

export default function DepositHistory() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDepositHistory = async () => {
      try {
        const res = await depositHistory();
        if (Array.isArray(res?.DataList)) {
          setRows(res.DataList);
        } else if (res?.DataList) {
          setRows([res.DataList]);
        } else {
          setRows([]);
        }
      } catch (err) {
        console.log("Deposit history error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadDepositHistory();
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <div className="flex items-center gap-3 ">
        <h1 className="profileH2">Deposit History</h1>
      </div>
      <motion.div
        variants={fadeDown}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="p-4  shadow-sm bg-white/80  border border-gray-200"
      >
        <div className="overflow-x-auto  border border-gray-300 shadow-sm">
          <div className="overflow-x-auto w-full">
            <table className="min-w-full divide-y divide-gray-600 text-sm text-left border-collapse">
              <thead className="bg-gray-100 text-gray-900 uppercase text-xs">
                <tr>
                  {allowedFields.map((key) => {
                    const Icon = fieldIcons[key] || FiHash;
                    return (
                      <th
                        key={key}
                        className="px-4 py-3 border-b border-r  border-gray-300"
                      >
                        <div className="flex items-center gap-3 whitespace-nowrap">
                          {key.replace(/([A-Z])/g, " $1")}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              {/* BODY */}
              <tbody className="divide-y divide-gray-100">
                {rows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={allowedFields.length}
                      className="px-4 py-3 text-center text-gray-500"
                    >
                      No deposit history found.
                    </td>
                  </tr>
                ) : (
                  rows.map((row, index) => (
                    <tr key={index} className="hover:bg-brand/5 transition">
                      {allowedFields.map((key) => {
                        const value = row[key];
                        return (
                          <td
                            key={key}
                            className="px-4 py-3 font-medium text-gray-900 border-b border-r  border-gray-300 whitespace-nowrap"
                          >
                            {value || ""}
                          </td>
                        );
                      })}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </>
  );
}
