import React from "react";
import { Route, Routes } from "react-router-dom";
import Register from "../components/auth/Register";
import ScrollToTop from "../components/ScrollToTop";
import Home from "../components/home/Home";
import MainLayout from "../layout/MainLayout";
import Toast from "../components/Alert/Toast";
import Dashboard from "../components/dashboard/Dashboard";
import Login from "../components/auth/Login";
import ProtectedRoute from "./ProtectedRoute";
import WithdrawalDetail from "../components/pages/WithdrawalDetail";
import DashboardHome from "../components/dashboard/DashboardHome";
import Profile from "../components/dashboard/Profile";
import DepositHistory from "../components/pages/DepositHistory";
import GetPackages from "../components/dashboard/GetPackages";
import CalendarPage from "../components/pages/CalendarPage";

const AppRoutes = () => {
  return (
    <>
      <ScrollToTop />
      <Toast />

      <Routes>
        {/* Public Routes */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="withdrawaldetail" element={<WithdrawalDetail />} />
          <Route path="profile" element={<Profile />} />
          <Route path="deposithistory" element={<DepositHistory />} />
          <Route path="packages" element={<GetPackages />} />
          <Route path="calendar" element={<CalendarPage />} />
        </Route>

        {/* Public Layout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
        </Route>
      </Routes>
    </>
  );
};

export default AppRoutes;
