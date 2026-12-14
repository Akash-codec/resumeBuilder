import React, { useContext, useState } from "react";
import { motion as Motion } from "motion/react";
import { LuArrowRight, LuCheck, LuFileSearch, LuPenLine, LuSparkles } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import HERO_IMG from "../assets/Hero-section.png";
import TEMPLATE_ONE from "../assets/template-one.png";
import TEMPLATE_TWO from "../assets/template-two.png";
import TEMPLATE_THREE from "../assets/template-three.png";
import Login from "./Auth/Login";
import Signup from "./Auth/Signup";
import Modal from "../Component/Modal";
import BrandMark from "../Component/BrandMark";
import { UserContext } from "../Context/UserContext";

const steps = [
  ["Build", "Shape every section with a live preview."],
  ["Check", "Upload the PDF you will actually submit."],
  ["Improve", "Act on an explainable score and missing terms."],
];
const templates = [[TEMPLATE_ONE, "Classic"], [TEMPLATE_TWO, "Modern"], [TEMPLATE_THREE, "Compact"]];

const Landingpage = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [openAuthModal, setOpenAuthModal] = useState(false);
  const [currentPage, setCurrentPage] = useState("Login");

  const handleCTA = () => user ? navigate("/dashboard") : setOpenAuthModal(true);

  return (
    <main className="min-h-dvh bg-white font-display text-[#232323]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8" aria-label="Primary navigation">
        <BrandMark />
        <div className="flex items-center gap-3">
          <a href="#workflow" className="hidden text-sm font-medium text-slate-600 hover:text-slate-950 sm:block">How it works</a>
          <button onClick={handleCTA} className="border border-slate-950 px-4 py-2 text-sm font-semibold hover:bg-slate-950 hover:text-white">
            {user ? "Open workspace" : "Sign in"}
          </button>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 md:px-8 lg:grid-cols-[0.86fr_1.14fr] lg:pb-28 lg:pt-20">
        <Motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <h1 className="max-w-[760px] text-[clamp(3.2rem,7vw,6.6rem)] font-medium leading-[0.9] tracking-[-0.065em]">
            Build proof.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-7 text-slate-600">
            Not paperwork. Write a focused resume, see every change live, then test the exact PDF against the role before you apply.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={handleCTA} className="inline-flex items-center justify-center gap-2 bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white hover:bg-accent">
              Start building <LuArrowRight aria-hidden="true" />
            </button>
            <button onClick={() => user ? navigate("/ats") : setOpenAuthModal(true)} className="inline-flex items-center justify-center gap-2 border border-slate-300 px-6 py-3.5 text-sm font-semibold hover:border-slate-950">
              <LuFileSearch aria-hidden="true" /> Check a PDF
            </button>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-slate-500"><LuCheck className="text-accent" /> Your uploaded PDF is analysed, not stored.</p>
        </Motion.div>

        <Motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.65, delay: 0.1 }} className="relative bg-mint p-3 sm:p-6 lg:-mr-16">
          <div className="grid min-h-[520px] overflow-hidden bg-white sm:grid-cols-[160px_1fr]" data-ui="live-product-stage">
            <div className="hidden bg-[#f3f3f3] p-5 sm:block">
              <p className="text-[13px] font-medium text-slate-700">Workspace</p>
              <div className="mt-8 space-y-3 text-sm font-medium">
                <p className="bg-slate-950 px-3 py-2.5 text-white">Builder</p>
                <p className="px-3 py-2.5 text-slate-700">ATS check</p>
                <p className="px-3 py-2.5 text-slate-700">Insights</p>
              </div>
            </div>
            <div className="relative overflow-hidden p-4 sm:p-7">
              <div className="mb-5 flex items-center justify-between bg-raised p-3">
                <div><p className="text-sm font-semibold">Product designer</p><p className="text-[13px] text-slate-600">Saved just now</p></div>
                <span className="bg-secondary-blue px-3 py-1.5 text-[13px] font-semibold text-accent">84% ready</span>
              </div>
              <Motion.img src={HERO_IMG} alt="Live resume builder showing an editable resume and preview" className="w-full border border-slate-200" initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} />
              <div className="absolute bottom-8 right-2 border border-slate-950 bg-white p-4 sm:right-8 sm:w-48">
                <p className="text-[13px] font-semibold text-accent">Next best action</p>
                <p className="mt-2 text-sm font-semibold">Add measurable impact to experience.</p>
              </div>
            </div>
          </div>
        </Motion.div>
      </section>

      <section id="workflow" className="bg-[#f3f3f3]">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <Motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-4xl font-medium leading-tight tracking-[-0.04em] md:text-5xl">A clear next step.</h2>
            </Motion.div>
            <div className="space-y-3">
              {steps.map(([title, copy], index) => (
                <Motion.div key={title} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: index * 0.08 }} className="px-1 py-5">
                  <div><h3 className="text-xl font-semibold">{title}</h3><p className="mt-1 text-slate-600">{copy}</p></div>
                </Motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
        <Motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><h2 className="max-w-2xl text-4xl font-medium tracking-[-0.04em] md:text-5xl">Build a role-ready PDF.</h2></div>
          <p className="max-w-md text-slate-600">Three focused templates, direct editing, AI writing support and feedback that explains the score.</p>
        </Motion.div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {templates.map(([template, name]) => (
            <Motion.button key={template} data-ui={`template-${name.toLowerCase()}`} onClick={handleCTA} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -6 }} viewport={{ once: true, amount: 0.25 }} className="group overflow-hidden border border-slate-200 bg-raised p-3 text-left">
              <img src={template} alt={`${name} resume template`} className="aspect-[4/5] w-full object-cover object-top" />
              <span className="mt-3 flex items-center justify-between text-sm font-semibold">{name} template<LuArrowRight className="transition-transform group-hover:translate-x-1" /></span>
            </Motion.button>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-2 lg:py-28">
          <Motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><h2 className="text-4xl font-medium tracking-[-0.04em] md:text-5xl">Small tools. Clear outcomes.</h2></Motion.div>
          <div className="space-y-3">
            {[[LuPenLine,"Live resume editing"],[LuFileSearch,"Explainable ATS analysis"],[LuSparkles,"Fact-safe AI suggestions"]].map(([Icon,label]) => (
              <Motion.div key={label} initial={{ opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex items-center gap-4 bg-white/10 p-5 text-lg">{React.createElement(Icon, { className: "text-mint" })}{label}</Motion.div>
            ))}
          </div>
        </div>
      </section>

      <Motion.section initial={{ opacity: 0.7 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.4 }} className="bg-mint px-5 py-20 text-center md:px-8 lg:py-28">
        <h2 className="mx-auto max-w-3xl text-5xl font-medium leading-none tracking-[-0.055em] md:text-7xl">Make every line earn its place.</h2>
        <button onClick={handleCTA} className="mt-8 inline-flex items-center gap-2 bg-slate-950 px-7 py-4 text-sm font-semibold text-white hover:bg-accent">Build your resume <LuArrowRight /></button>
      </Motion.section>

      <footer className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 text-sm text-slate-500 md:grid-cols-3 md:px-8">
          <BrandMark /><p>Build → Check → Improve</p><p className="md:text-right">Designed and developed by Akash Kumar.</p>
        </div>
      </footer>

      <Modal isOpen={openAuthModal} onClose={() => { setOpenAuthModal(false); setCurrentPage("Login"); }} hideHeader>
        {currentPage === "Login" ? <Login setCurrentPage={setCurrentPage} /> : <Signup setCurrentPage={setCurrentPage} />}
      </Modal>
    </main>
  );
};

export default Landingpage;
