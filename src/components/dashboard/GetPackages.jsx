import { useQuery } from "@tanstack/react-query";
import { dashboard, getPackages, purchaseHistory } from "../../services/api";
import { fadeDown } from "../../data/motionVariants";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import Loader from "../Alert/Loader";
import { FaGem, FaCrown, FaStar, FaWallet } from "react-icons/fa";
const GetPackages = () => {
  const {
    data: packageRes,
    isLoading: packageLoading,
    isError: packageError,
    error: packageErrorMsg,
  } = useQuery({
    queryKey: ["packages"],
    queryFn: getPackages,
  });

  const {
    data: dashboardRes,
    isLoading: dashboardLoading,
    isError: dashboardError,
  } = useQuery({
    queryKey: ["dashboard"],
    queryFn: dashboard,
  });

  const {
    data: purchaseRes,
    isLoading: purchaseLoading,
    isError: purchaseError,
  } = useQuery({
    queryKey: ["purchaseHistory"],
    queryFn: purchaseHistory,
  });

  if (packageLoading || dashboardLoading || purchaseLoading) {
    return <Loader />;
  }
  if (packageError || dashboardError || purchaseError) {
    return (
      <>
        <p className="text-red-500">Something went wrong</p>
      </>
    );
  }
  const packages = packageRes?.DataList ?? [];
  const wallet = dashboardRes?.WalletBalance?.[0] ?? {};
  const transactions = purchaseRes?.DataList ?? [];

  return (
    <>
      <div>
        <motion.div
          variants={fadeDown}
          initial="hidden"
          animate="visible"
          className="
     mt-2 
    px-5 py-4
    rounded-xl
    bg-white
    shadow-lg
    flex justify-between items-center
  "
        >
          {/* Left side */}
          <div>
            <p className="text-gray-600 text-sm uppercase tracking-wide">
              Available Balance
            </p>
            <p className="text-3xl font-bold text-green-700 mt-1">
              ₹ {wallet.Ewallet}
            </p>
          </div>

          <div className="flex items-center">
            <div
              className="
      bg-green-500/20
      p-4
      rounded-full
      shadow border border-green-600/15
    "
            >
              <FaWallet className="text-green-600 text-2xl" />
            </div>
          </div>
        </motion.div>

        <div className="p-4  mt-8 bg-gradient-to-tr from-brand/30 to-brand/80 shadow rounded-3xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => {
            const icon =
              pkg.PACKAGENAME === "Bronze" ? (
                <FaStar className="text-orange-400 text-5xl" />
              ) : pkg.PACKAGENAME === "Silver" ? (
                <FaGem className="text-gray-400 text-5xl" />
              ) : (
                <FaCrown className="text-amber-400 text-5xl" />
              );

            return (
              <Tilt
                key={pkg.PID}
                tiltMaxAngleX={4}
                tiltMaxAngleY={4}
                scale={1.03}
                transitionSpeed={700}
                glareEnable={false}
              >
                <motion.div
                  variants={fadeDown}
                  initial="hidden"
                  animate="visible"
                  custom={index}
                  className="relative bg-white border border-gray-300 shadow-xl rounded-3xl p-8 text-center "
                >
                  <div className="flex justify-center mb-4">{icon}</div>

                  <h3 className="text-2xl font-bold text-gray-800 mb-3">
                    {pkg.PACKAGENAME}
                  </h3>

                  <div className="mb-6">
                    <p className="text-4xl font-extrabold bg-gradient-to-r from-brand to-brand/70 bg-clip-text text-transparent">
                      ₹ {pkg.AMOUNT}
                    </p>
                  </div>
                </motion.div>
              </Tilt>
            );
          })}
        </div>

        <div className="mt-8">
          <h2 className="profileH2">Transaction History</h2>
        </div>
        <div className=" mt-6 ">
          <div className="overflow-hidden rounded  bg-white shadow border-gray-300">
            {/* Header */}
            <div className="grid grid-cols-4 bg-gray-200 text-gray-800 font-semibold text-sm px-6 py-4">
              <div>Package</div>
              <div className="text-right">Amount</div>
              <div className="text-center">Date</div>
              <div className="text-center">Status</div>
            </div>

            {/* Rows */}
            {transactions.map((txn, index) => (
              <motion.div
                key={txn.ROWNUMBER}
                variants={fadeDown}
                initial="hidden"
                animate="visible"
                custom={index}
                className="grid grid-cols-4 px-6 py-4 items-center bg-white/70  border-t border-gray-200 hover:bg-gray-100 transition"
              >
                {/* Package */}
                <div>
                  <span className="bg-brand/5 border border-brand border-dashed px-3 py-1 rounded font-semibold text-brand">
                    {txn.PACKAGENAME}
                  </span>
                </div>

                {/* Amount */}
                <div className="text-right text-xl font-bold  text-green-700">
                  ₹ {txn.AMOUNT}
                </div>

                {/* Date */}
                <div className="text-center text-sm font-semibold text-gray-600">
                  {txn.DATE}
                </div>

                {/* Status */}
                <div className="text-center">
                  <span
                    className={`px-3 py-1.5 text-xs rounded font-semibold
              ${
                txn.STATUS === "Completed"
                  ? "bg-green-50 text-green-600"
                  : "bg-yellow-100 text-yellow-600"
              }
            `}
                  >
                    {txn.STATUS}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default GetPackages;
