import { Outlet } from "react-router-dom";
import Header from "../components/header-box/Header";

export default function MainLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}
