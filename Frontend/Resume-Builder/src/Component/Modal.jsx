import React from "react";

const Modal = ({
  children,
  isOpen,
  onClose,
  title,
  hideHeader,
  showActionBtn,
  actionBtnIcon = null,
  actionBtnText,
  onActionClick,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex h-full w-full items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm" role="dialog" aria-modal="true">
      {/* Model content  */}
      <div className="relative flex max-h-[94vh] max-w-[98vw] flex-col overflow-hidden border border-slate-200 bg-white shadow-2xl"> {/* taste-skill-ignore: modal overlay needs elevation */}
        {/* Modal Header  */}
        {!hideHeader && (
          <div className="flex items-center justify-between bg-raised p-4">
            <h3 className="md:text-lg font-medium text-primary-black">
              {title}
            </h3>

            {showActionBtn && (
              <button
                className="btn-small-light mr-12"
                onClick={() => {
                  onActionClick();
                }}
              >
                {actionBtnIcon}
                {actionBtnText}
              </button>
            )}
          </div>
        )}
        <button
          type="button"
          className="absolute top-3 right-3 grid size-8 place-items-center text-sm text-slate-400 hover:bg-slate-100 hover:text-slate-950"
          aria-label="Close dialog"
          onClick={onClose}
        >
          <svg
            className="w-3 h-3"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1 L13 13 M13 1 L1 13"
            />
          </svg>
        </button>

        {/* Modal Body Scrollable  */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
