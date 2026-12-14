import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../Component/Input/Input";
import axiosInstance from "../../Utils/axiosInstance";
import { API_PATHS } from "../../Utils/apiPaths";

const CreateResumeform = () => {
  const [title, setTitle] = useState("");
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  // Handle Create Resume
  const handleCreateResume = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Please enter Resume title");
      return;
    }

    setError("");

    // Create Resume API Call
    try {
      const response = await axiosInstance.post(API_PATHS.RESUME.CREATE, {
        title: title.trim(),
      });

      if(response.data?._id){
        navigate(`/resume/${response.data?._id}`)
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("Somthing went wrong");
      }
    }
  };
  return (
    <div className="flex w-[90vw] max-w-xl flex-col justify-center p-7 sm:p-9">
      <p className="text-sm font-medium text-accent">New document</p>
      <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em]">Create a resume</h3>
      <p className="mt-2 mb-5 text-sm leading-6 text-slate-500">
        Give it a clear title. You can edit every detail afterwards.
      </p>

      <form onSubmit={handleCreateResume}>
        <Input
          value={title}
          onChange={({ target }) => setTitle(target.value)}
          label="Resume title"
          placeholder="e.g. Frontend developer resume"
          type="text"
        />
        {error && <p className="text-red-500 text-xs pb-2.5">{error}</p>}

        <button type="submit" className="btn-primary">
          Create Resume
        </button>
      </form>
    </div>
  );
};

export default CreateResumeform;
