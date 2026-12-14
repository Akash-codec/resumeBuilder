import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import UserProvider from "./Context/UserProvider";

const Landingpage = lazy(() => import("./Pages/Landingpage"));
const Dashboard = lazy(() => import("./Pages/Home/Dashboard"));
const EditResume = lazy(() => import("./Pages/ResumeUpdate/form/EditResume"));
const ATSChecker = lazy(() => import("./Pages/ATSChecker"));
const Analytics = lazy(() => import("./Pages/Analytics"));

const App = () => {
  return (
    <UserProvider>
      <Router>
        <Suspense fallback={<div className="grid min-h-dvh place-items-center text-sm text-slate-500">Loading workspace…</div>}>
          <Routes>
            <Route path="/" element={<Landingpage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/resume/:resumeId" element={<EditResume />} />
            <Route path="/ats" element={<ATSChecker />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </Suspense>
      </Router>
      <Toaster
        toastOptions={{
          className: "",
          style: {
            fontSize: "13px",
          },
        }}
      />
    </UserProvider>
  );
};

export default App;
