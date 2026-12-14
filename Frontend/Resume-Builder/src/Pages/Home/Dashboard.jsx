import React, { useEffect, useState } from "react";
import { motion as Motion } from "motion/react";
import { LuArrowRight, LuCirclePlus, LuFileSearch } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../Utils/axiosInstance";
import { API_PATHS } from "../../Utils/apiPaths";
import DashboardLayout from "../../Component/Layout/DashboardLayout";
import { formatDate } from "../../Utils/helper";
import ResumeSummaryCard from "../../Component/Cards/ResumeSummaryCard";
import CreateResumeform from "./CreateResumeform";
import Modal from "../../Component/Modal";

const Dashboard = () => {
  const navigate = useNavigate();
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [resumes, setResumes] = useState([]);
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      axiosInstance.get(API_PATHS.RESUME.GET_ALL),
      axiosInstance.get(API_PATHS.ANALYTICS.OVERVIEW),
    ]).then(([resumeResponse, overviewResponse]) => {
      if (active) {
        setResumes(resumeResponse.data);
        setOverview(overviewResponse.data);
      }
    }).catch(() => {}).finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  return (
    <DashboardLayout>
      <header className="flex flex-col justify-between gap-5 pb-7 sm:flex-row sm:items-end">
        <div><p className="text-sm font-medium text-accent">Your workspace</p><h1 className="mt-2 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Resume command centre</h1><p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">Continue a draft, test the PDF, and improve the application from one clear place.</p></div>
        <button onClick={() => setOpenCreateModal(true)} className="btn-small self-start sm:self-auto"><LuCirclePlus /> New resume</button>
      </header>

      <section className="grid gap-3 sm:grid-cols-3">
        {[
          ["Resumes", overview?.resumes.total ?? "—"],
          ["Average completion", overview ? `${overview.resumes.averageCompletion}%` : "—"],
          ["Best ATS score", overview ? `${overview.ats.bestScore}/100` : "—"],
        ].map(([label, value]) => <div key={label} className="bg-raised p-5"><p className="text-xs text-slate-500">{label}</p><p className="mt-1 text-2xl font-semibold">{value}</p></div>)}
      </section>

      <section className="my-8 grid gap-4 bg-secondary-blue p-5 md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex items-start gap-4"><span className="grid size-10 shrink-0 place-items-center bg-white text-accent"><LuFileSearch /></span><div><p className="font-semibold">Check the PDF you plan to send</p><p className="mt-1 text-sm text-slate-600">Upload your own resume and compare it with a target job description.</p></div></div>
        <button onClick={() => navigate("/ats")} className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-slate-950">Open ATS checker <LuArrowRight /></button>
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-semibold">Recent resumes</h2><span className="text-xs text-slate-400">Most recently updated first</span></div>
        {loading ? <div className="border border-slate-200 p-8 text-sm text-slate-500">Loading resumes…</div> : resumes.length ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {resumes.map((resume, index) => (
              <Motion.div key={resume._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}>
                <ResumeSummaryCard imgUrl={resume.thumbnailLink || null} title={resume.title} lastUpdated={formatDate(resume.updatedAt)} exportCount={resume.exportCount || 0} onSelect={() => navigate(`/resume/${resume._id}`)} />
              </Motion.div>
            ))}
          </div>
        ) : (
          <button onClick={() => setOpenCreateModal(true)} className="grid min-h-64 w-full place-items-center border border-dashed border-slate-300 bg-raised p-8 text-center hover:border-accent">
            <span><LuCirclePlus className="mx-auto mb-3 text-2xl text-accent" /><strong className="block">Create your first resume</strong><small className="mt-1 block text-slate-500">Start with a title. Add the details one section at a time.</small></span>
          </button>
        )}
      </section>

      <Modal isOpen={openCreateModal} onClose={() => setOpenCreateModal(false)} hideHeader><CreateResumeform /></Modal>
    </DashboardLayout>
  );
};

export default Dashboard;
