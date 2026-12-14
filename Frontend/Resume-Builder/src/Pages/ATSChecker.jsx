import React, { useEffect, useRef, useState } from "react";
import { motion as Motion } from "motion/react";
import { LuCheck, LuFiles, LuFileText, LuInfo, LuUpload, LuX } from "react-icons/lu";
import toast from "react-hot-toast";
import DashboardLayout from "../Component/Layout/DashboardLayout";
import axiosInstance from "../Utils/axiosInstance";
import { API_PATHS } from "../Utils/apiPaths";
import { formatDate } from "../Utils/helper";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const breakdownLabels = { jobMatch: "Job match", sections: "Sections", contact: "Contact", content: "Content", readability: "Readability" };
const breakdownMax = { jobMatch: 30, sections: 25, contact: 15, content: 20, readability: 10 };

const ATSChecker = () => {
  const inputRef = useRef(null);
  const [source, setSource] = useState("portal");
  const [resumes, setResumes] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState("");
  const [file, setFile] = useState(null);
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    Promise.all([
      axiosInstance.get(API_PATHS.RESUME.GET_ALL),
      axiosInstance.get(API_PATHS.ATS.HISTORY, { params: { limit: 5 } }),
    ]).then(([resumeResponse, historyResponse]) => {
      setResumes(resumeResponse.data);
      setHistory(historyResponse.data);
      if (resumeResponse.data.length) setSelectedResumeId(resumeResponse.data[0]._id);
      else setSource("upload");
    }).catch(() => setSource("upload"));
  }, []);

  const selectFile = (candidate) => {
    if (!candidate) return;
    if (candidate.type !== "application/pdf" && !candidate.name.toLowerCase().endsWith(".pdf")) return toast.error("Choose a PDF file.");
    if (candidate.size > MAX_FILE_SIZE) return toast.error("PDF must be 5 MB or smaller.");
    setFile(candidate);
    setResult(null);
  };

  const analyze = async (event) => {
    event.preventDefault();
    if (source === "portal" && !selectedResumeId) return toast.error("Choose one of your saved resumes.");
    if (source === "upload" && !file) return toast.error("Upload your resume PDF first.");
    const formData = new FormData();
    if (source === "portal") formData.append("resumeId", selectedResumeId);
    else formData.append("resume", file);
    formData.append("jobTitle", jobTitle.trim());
    formData.append("jobDescription", jobDescription.trim());
    setLoading(true);
    try {
      const { data } = await axiosInstance.post(API_PATHS.ATS.ANALYZE, formData);
      setResult(data);
      setHistory((current) => [data, ...current.filter((item) => item._id !== data._id)].slice(0, 5));
      toast.success("Analysis complete");
    } catch (error) {
      toast.error(error.response?.data?.message || "The resume could not be analysed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <header className="pb-7"><p className="text-sm font-medium text-accent">Build → Check → Improve</p><h1 className="mt-2 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">ATS resume checker</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Check a resume built in your workspace or upload the exact PDF you plan to submit. Add a job description for keyword matching.</p></header>

      <div className="mt-8 grid gap-8 xl:grid-cols-[0.85fr_1.15fr]">
        <form onSubmit={analyze} className="surface p-5 sm:p-6">
          <label className="text-sm font-semibold">Resume source</label>
          <div className="mt-2 grid grid-cols-2 bg-raised p-1">
            <button type="button" onClick={() => setSource("portal")} disabled={!resumes.length} className={`flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold ${source === "portal" ? "bg-slate-950 text-white" : "text-slate-600 hover:bg-white"}`}><LuFiles /> My resumes</button>
            <button type="button" onClick={() => setSource("upload")} className={`flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold ${source === "upload" ? "bg-slate-950 text-white" : "text-slate-600 hover:bg-white"}`}><LuUpload /> Upload PDF</button>
          </div>

          {source === "portal" ? <div className="mt-4 max-h-64 space-y-2 overflow-y-auto custom-scrollbar">
            {resumes.map((resume) => <button key={resume._id} type="button" onClick={() => { setSelectedResumeId(resume._id); setResult(null); }} className={`flex w-full items-center gap-3 p-3 text-left ${selectedResumeId === resume._id ? "bg-secondary-blue ring-2 ring-accent/20" : "bg-raised hover:bg-slate-100"}`}>
              <span className="grid size-12 shrink-0 place-items-center overflow-hidden bg-white text-accent">{resume.thumbnailLink ? <img src={resume.thumbnailLink} alt="" className="h-full w-full object-cover object-top" /> : <LuFileText />}</span>
              <span className="min-w-0"><strong className="block truncate text-sm">{resume.title}</strong><small className="mt-0.5 block text-slate-500">Updated {formatDate(resume.updatedAt)}</small></span>
              {selectedResumeId === resume._id && <LuCheck className="ml-auto shrink-0 text-accent" />}
            </button>)}
          </div> : <>
            <button type="button" onClick={() => inputRef.current?.click()} onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(event) => { event.preventDefault(); setDragging(false); selectFile(event.dataTransfer.files[0]); }} className={`mt-4 grid min-h-44 w-full place-items-center border border-dashed p-6 text-center ${dragging ? "border-accent bg-secondary-blue" : "border-slate-300 bg-raised hover:border-accent"}`}>
              {file ? <span><LuFileText className="mx-auto text-3xl text-accent" /><strong className="mt-3 block max-w-xs truncate">{file.name}</strong><small className="mt-1 block text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB · Click to replace</small></span> : <span><LuUpload className="mx-auto text-3xl text-accent" /><strong className="mt-3 block">Drop your PDF here</strong><small className="mt-1 block text-slate-500">or click to browse · 5 MB maximum</small></span>}
            </button>
            <input ref={inputRef} type="file" accept="application/pdf,.pdf" onChange={(event) => selectFile(event.target.files[0])} className="hidden" />
          </>}

          <label htmlFor="jobTitle" className="mt-6 block text-sm font-semibold">Target role <span className="font-normal text-slate-400">optional</span></label>
          <input id="jobTitle" value={jobTitle} onChange={(event) => setJobTitle(event.target.value)} maxLength={100} placeholder="e.g. Frontend developer" className="form-input" />
          <label htmlFor="jobDescription" className="mt-5 block text-sm font-semibold">Job description <span className="font-normal text-slate-400">optional</span></label>
          <textarea id="jobDescription" value={jobDescription} onChange={(event) => setJobDescription(event.target.value)} maxLength={12000} rows={8} placeholder="Paste the job requirements here for a keyword match…" className="form-input resize-y" />
          <div className="mt-2 flex items-start gap-2 text-xs leading-5 text-slate-500"><LuInfo className="mt-0.5 shrink-0" /> This is an explainable screening estimate, not a guarantee from a specific employer’s ATS.</div>
          <button type="submit" disabled={loading || (source === "portal" ? !selectedResumeId : !file)} className="btn-primary mt-6">{loading ? "Analysing resume…" : "Analyse resume"}</button>
        </form>

        <section aria-live="polite">
          {result ? <Motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
            <div className="grid border border-slate-200 bg-slate-950 text-white sm:grid-cols-[180px_1fr]">
              <div className="grid place-items-center bg-white/5 p-7 text-center"><div><p className="text-6xl font-semibold tracking-[-0.06em]">{result.score}</p><p className="mt-1 text-sm font-semibold text-mint">{result.label}</p></div></div>
              <div className="p-6"><p className="text-sm font-semibold">Score breakdown</p><div className="mt-5 space-y-4">{Object.entries(result.breakdown).map(([key, value]) => <div key={key}><div className="mb-1.5 flex justify-between text-xs"><span>{breakdownLabels[key]}</span><span>{value}/{breakdownMax[key]}</span></div><div className="h-1.5 bg-white/15"><div className="h-full bg-mint" style={{ width: `${Math.min((value / breakdownMax[key]) * 100, 100)}%` }} /></div></div>)}</div></div>
            </div>

            <div className="surface p-6"><h2 className="font-semibold">What to improve next</h2><ul className="mt-4 list-disc space-y-3 pl-5">{result.recommendations.map((item) => <li key={item} className="text-sm leading-6 text-slate-600">{item}</li>)}</ul></div>

            {(result.matchedKeywords.length > 0 || result.missingKeywords.length > 0) && <div className="grid gap-5 sm:grid-cols-2"><KeywordList title="Matched terms" items={result.matchedKeywords} icon={LuCheck} tone="good" /><KeywordList title="Missing terms" items={result.missingKeywords} icon={LuX} tone="warn" /></div>}
          </Motion.div> : <div className="grid min-h-[430px] place-items-center border border-dashed border-slate-300 bg-raised p-8 text-center"><div><span className="mx-auto grid size-12 place-items-center bg-secondary-blue text-xl text-accent"><LuFileText /></span><h2 className="mt-4 font-semibold">Your analysis will appear here</h2><p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">You’ll see the overall score, its exact components, matched terms and a prioritized improvement list.</p></div></div>}
        </section>
      </div>

      {history.length > 0 && <section className="mt-10"><h2 className="text-lg font-semibold">Recent checks</h2><div className="mt-4 space-y-2">{history.map((item) => <button key={item._id} onClick={() => setResult(item)} className="grid w-full grid-cols-[1fr_auto] items-center gap-4 bg-raised p-4 text-left hover:bg-secondary-blue sm:grid-cols-[1fr_180px_100px]"><div className="min-w-0"><p className="truncate text-sm font-semibold">{item.sourceFileName}</p><p className="text-xs text-slate-500">{formatDate(item.createdAt)}</p></div><span className="hidden text-sm text-slate-500 sm:block">{item.jobTitle || "Structure review"}</span><span className="text-sm font-semibold text-accent">{item.score}/100</span></button>)}</div></section>}
    </DashboardLayout>
  );
};

const KeywordList = ({ title, items, icon: Icon, tone }) => <div className="surface p-5"><h3 className="flex items-center gap-2 text-sm font-semibold">{React.createElement(Icon, { className: tone === "good" ? "text-emerald-600" : "text-amber-600" })}{title}</h3><div className="mt-4 flex flex-wrap gap-2">{items.length ? items.slice(0, 12).map((item) => <span key={item} className="border border-slate-200 bg-raised px-2.5 py-1 text-xs text-slate-600">{item}</span>) : <span className="text-xs text-slate-400">None found</span>}</div></div>;

export default ATSChecker;
