import React, { useEffect, useState } from "react";
import { LuArrowRight, LuChartNoAxesCombined, LuDownload, LuFileCheck2, LuFiles } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../Component/Layout/DashboardLayout";
import axiosInstance from "../Utils/axiosInstance";
import { API_PATHS } from "../Utils/apiPaths";

const templateNames = { templateOne: "Classic", templateTwo: "Modern", templateThree: "Compact" };

const Analytics = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    let active = true;
    axiosInstance.get(API_PATHS.ANALYTICS.OVERVIEW).then((response) => active && setData(response.data)).catch(() => active && setData({ resumes: { total: 0, exports: 0, averageCompletion: 0, templateUsage: {} }, ats: { totalAnalyses: 0, averageScore: 0, bestScore: 0 } }));
    return () => { active = false; };
  }, []);

  const metrics = [
    ["Resumes", data?.resumes.total ?? "—", LuFiles],
    ["Exports", data?.resumes.exports ?? "—", LuDownload],
    ["Average completion", data ? `${data.resumes.averageCompletion}%` : "—", LuFileCheck2],
    ["Average ATS score", data ? `${data.ats.averageScore}/100` : "—", LuChartNoAxesCombined],
  ];
  const maxTemplateUse = Math.max(1, ...Object.values(data?.resumes.templateUsage || {}));

  return (
    <DashboardLayout>
      <header className="flex flex-col justify-between gap-5 pb-7 sm:flex-row sm:items-end"><div><p className="text-sm font-medium text-accent">Evidence, not activity</p><h1 className="mt-2 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Resume insights</h1><p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">A compact view of completion, exports and ATS readiness across your workspace.</p></div><button onClick={() => navigate("/ats")} className="btn-small self-start sm:self-auto">Run a check <LuArrowRight /></button></header>

      <section className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(([label, value, Icon]) => <div key={label} className="bg-raised p-5">{React.createElement(Icon, { className: "text-xl text-accent" })}<p className="mt-6 text-3xl font-semibold tracking-[-0.04em]">{value}</p><p className="mt-1 text-xs text-slate-500">{label}</p></div>)}
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="surface p-6"><p className="text-sm font-medium text-accent">Template mix</p><h2 className="mt-2 text-xl font-semibold">What you build with</h2><div className="mt-8 space-y-5">{Object.keys(data?.resumes.templateUsage || {}).length ? Object.entries(data.resumes.templateUsage).map(([key, value]) => <div key={key}><div className="mb-2 flex justify-between text-sm"><span>{templateNames[key] || key}</span><span className="text-xs text-slate-500">{value}</span></div><div className="h-2 bg-raised"><div className="h-full bg-accent" style={{ width: `${(value / maxTemplateUse) * 100}%` }} /></div></div>) : <p className="text-sm text-slate-500">Template usage will appear after you create a resume.</p>}</div></section>
        <section className="bg-slate-950 p-6 text-white"><p className="text-sm font-medium text-mint">Readiness snapshot</p><div className="mt-8 grid grid-cols-2 gap-6"><div><p className="text-5xl font-semibold tracking-[-0.06em]">{data?.ats.bestScore ?? "—"}</p><p className="mt-2 text-xs text-white/60">Best ATS score</p></div><div><p className="text-5xl font-semibold tracking-[-0.06em]">{data?.ats.totalAnalyses ?? "—"}</p><p className="mt-2 text-xs text-white/60">Checks completed</p></div></div><p className="mt-10 bg-white/10 p-4 text-sm leading-6 text-white/70">Scores become useful when the same resume improves over time. Use the recommendations, update the file, then check it again.</p></section>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
