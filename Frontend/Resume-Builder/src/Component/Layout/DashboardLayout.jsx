import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../../Context/UserContext";
import Navbar from "./Navbar";

const DashboardLayout = ({ children }) => {
  const { user, loading } = useContext(UserContext);

  if (loading) return <div className="grid min-h-dvh place-items-center text-sm text-slate-500">Opening your workspace…</div>;
  if (!user) return <Navigate to="/" replace />;

  return (
    <div className="min-h-dvh bg-[#eef3f4] lg:flex">
      <Navbar />
      <main className="min-w-0 flex-1 p-2 pb-24 lg:p-2 lg:pl-0">
        <div className="min-h-[calc(100vh-16px)] bg-white p-5 sm:p-7 lg:rounded-2xl lg:p-8">
          {user && children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
