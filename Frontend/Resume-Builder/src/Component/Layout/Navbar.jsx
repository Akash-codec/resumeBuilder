import React from "react";
import { LuChartNoAxesCombined, LuFileSearch, LuFiles } from "react-icons/lu";
import { NavLink } from "react-router-dom";
import BrandMark from "../BrandMark";
import ProfileInfoCard from "../Cards/ProfileInfoCard";

const items = [
  ["/dashboard", "Resumes", LuFiles],
  ["/ats", "ATS checker", LuFileSearch],
  ["/analytics", "Insights", LuChartNoAxesCombined],
];

const Navbar = () => (
  <aside className="flex bg-[#eef3f4] lg:min-h-dvh lg:w-[228px] lg:flex-col">
    <div className="flex w-full items-center justify-between px-4 py-4 lg:block lg:px-6 lg:py-6">
      <BrandMark to="/dashboard" />
      <div className="lg:hidden"><ProfileInfoCard compact /></div>
    </div>
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 bg-white p-2 lg:static lg:mt-5 lg:block lg:bg-transparent lg:px-3" aria-label="Workspace">
      {items.map(([to, label, Icon]) => (
        <NavLink key={to} to={to} className={({ isActive }) => `flex items-center justify-center gap-2 px-3 py-3 text-xs font-medium lg:mb-1 lg:justify-start lg:text-sm ${isActive ? "bg-slate-950 text-white" : "text-slate-600 hover:bg-white hover:text-slate-950"}`}>
          {React.createElement(Icon, { className: "text-lg", "aria-hidden": true })} <span>{label}</span>
        </NavLink>
      ))}
    </nav>
    <div className="mt-auto hidden bg-white/60 p-4 lg:block"><ProfileInfoCard /></div>
  </aside>
);

export default Navbar;
