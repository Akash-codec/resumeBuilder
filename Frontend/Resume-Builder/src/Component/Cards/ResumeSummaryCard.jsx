import React from "react";
import { LuArrowUpRight, LuFileText } from "react-icons/lu";

const ResumeSummaryCard = ({ imgUrl, title, lastUpdated, exportCount, onSelect }) => (
  <button className="group w-full overflow-hidden border border-slate-200 bg-white text-left hover:border-slate-400" onClick={onSelect}>
    <div className="relative h-56 overflow-hidden bg-raised p-4">
      {imgUrl ? <img src={imgUrl} alt="" className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]" /> : <div className="grid h-full place-items-center border border-dashed border-slate-300"><LuFileText className="text-3xl text-slate-300" /></div>}
      <span className="absolute right-3 top-3 grid size-8 place-items-center bg-white text-slate-700"><LuArrowUpRight /></span>
    </div>
    <div className="p-4"><div className="flex items-start justify-between gap-3"><h3 className="truncate font-semibold">{title}</h3><span className="text-xs text-slate-500">{exportCount} exports</span></div><p className="mt-1 text-xs text-slate-500">Updated {lastUpdated}</p></div>
  </button>
);

export default ResumeSummaryCard;
