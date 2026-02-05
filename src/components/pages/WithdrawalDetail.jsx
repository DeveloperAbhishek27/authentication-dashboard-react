import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { dashboard } from "../../services/api";
import { fadeDown, fadeUp } from "../../data/motionVariants";
import Loader from "../Alert/Loader";
import Tilt from "react-parallax-tilt";
import { BsCheckCircle, BsXCircle, BsClock } from "react-icons/bs";

const WithdrawalDetail = () => {
  const [withdrawalDetail, setWithdrawalDetail] = useState({});
  const [loading, setLoading] = useState(true);

  const withdrawalStats = [
    {
      id: 1,
      title: "Requested",
      icon: <BsClock className="text-xl" />,
      amount: withdrawalDetail?.RequestedWithdrawal || 0,
      count: withdrawalDetail?.RequestedWithdrawalCount || 0,
      color: "text-brand",
      bgColor: "bg-brand/10",
    },
    {
      id: 2,
      title: "Paid",
      icon: <BsCheckCircle className="text-xl" />,
      amount: withdrawalDetail?.PaidWithdrawal || 0,
      count: withdrawalDetail?.PaidWithdrawalCount || 0,
      color: "text-emerald-600",
      borderColor: "border-gray-200",
      bgColor: "bg-emerald-50",
    },
    {
      id: 3,
      title: "Rejected",
      icon: <BsXCircle className="text-xl" />,
      amount: withdrawalDetail?.RejectedWithdrawal || 0,
      count: withdrawalDetail?.RejectedWithdrawalCount || 0,
      color: "text-rose-600",
      bgColor: "bg-rose-50",
      borderColor: "border-gray-200",
    },
  ];

  useEffect(() => {
    const loadWithdrawalDetail = async () => {
      try {
        const res = await dashboard();
        console.log("API Response:", res);

        if (res?.WithdrawalDetail?.[0]) {
          setWithdrawalDetail(res.WithdrawalDetail[0]);
        } else if (res?.withdrawalDetail) {
          setWithdrawalDetail(res.withdrawalDetail);
        }
      } catch (err) {
        console.error("Error loading withdrawal details:", err);
      } finally {
        setLoading(false);
      }
    };

    loadWithdrawalDetail();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <section>
      <div className="max-w-7xl mx-auto">
        <motion.div variants={fadeDown} initial="hidden" animate="visible">
          <div className="flex items-center justify-between mb-4">
            <div className="mb-4">
              <h2 className="profileH2">Withdrawal Details</h2>
              <p className=" bg-clip-text text-transparent bg-gradient-to-r from-gray-600 to-gray-400 font-semibold mt-2">
                Track your withdrawals and earnings
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
          {withdrawalStats.map((stat, index) => (
            <Tilt key={stat.id} tiltMaxAngleX={4} tiltMaxAngleY={4}>
              <motion.div
                variants={fadeDown}
                initial="hidden"
                animate="visible"
                custom={index}
                className={`
                  rounded-3xl p-6 border border-gray-100bg-white shadow transition-all duration-300
                        `}
              >
                <div
                  className={`absolute inset-0  rounded-3xl opacity-70 pointer-events-none  bg-white`}
                />

                {/* CONTENT */}
                <div className="relative z-10">
                  {/* TOP */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="p-3 rounded-2xl bg-white shadow">
                      <div className={`${stat.color} text-xl`}>{stat.icon}</div>
                    </div>

                    <span
                      className={`
              text-xs font-semibold px-3 py-1 rounded-lg
              ${stat.color} bg-white border ${stat.borderColor}
            `}
                    >
                      {stat.count}{" "}
                      {stat.count === 1 ? "transaction" : "transactions"}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-1">
                    {stat.title}
                  </h3>

                  <div className="flex items-end gap-2 mb-3">
                    <span className="text-3xl font-bold text-gray-900">
                      $
                      {parseFloat(stat.amount).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                    <span className="text-xs text-gray-500 pb-1">
                      Total Amount
                    </span>
                  </div>
                </div>
              </motion.div>
            </Tilt>
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="bg-white mt-8 rounded border border-gray-200 shadow-sm overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="text-left py-4 px-6 text-[14px] font-semibold text-gray-700 uppercase tracking-wider">
                    Status
                  </th>

                  <th className="text-left py-4 px-6 text-[14px] font-semibold text-gray-700 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="text-left py-4 px-6 text-[14px] font-semibold text-gray-700 uppercase tracking-wider">
                    Count
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-300">
                {withdrawalStats.map((stat, index) => {
                  return (
                    <motion.tr
                      key={stat.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center">
                          <div className={`  mr-3`}>
                            <div
                              className={`p-3 ${stat.color} bg-white shadow-2xl border rounded-2xl`}
                            >
                              {stat.icon}
                            </div>
                          </div>
                          <div>
                            <span className="font-medium text-gray-900">
                              {stat.title}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        <div className="text-lg font-bold text-gray-900">
                          <span className=" text-green-600"> $ </span>
                          {parseFloat(stat.amount).toLocaleString("en-IN", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                          {stat.count}
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WithdrawalDetail;
