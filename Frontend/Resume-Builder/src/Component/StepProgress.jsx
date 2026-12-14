import React from "react";

const StepProgress = ({ progress }) => {
  return (
    <div className="h-1.5 w-full overflow-hidden bg-slate-100">
      <div
        className="h-full bg-accent transition-[width]"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};

export default StepProgress;
