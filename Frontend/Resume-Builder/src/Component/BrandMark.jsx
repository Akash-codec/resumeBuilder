import React from "react";
import { Link } from "react-router-dom";

const BrandMark = ({ to = "/", light = false }) => (
  <Link to={to} className={`inline-flex items-center gap-2 text-lg font-semibold tracking-[-0.03em] ${light ? "text-white" : "text-slate-950"}`} aria-label="Resume home">
    <span className={`grid size-8 place-items-center border text-sm ${light ? "border-white/30 bg-white/10" : "border-slate-950 bg-mint"}`}>R</span>
    Resume<span className="text-accent">.</span>
  </Link>
);

export default BrandMark;
