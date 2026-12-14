import React, { useState } from "react";
import { LuSparkles } from "react-icons/lu";
import toast from "react-hot-toast";
import Input from "../../../Component/Input/Input";
import ProfilePhotoSelector from "../../../Component/Input/ProfilePhotoSelector";
import axiosInstance from "../../../Utils/axiosInstance";
import { API_PATHS } from "../../../Utils/apiPaths";

const ProfileInfoForm = ({ profileData, updateSection }) => {
  const [generating, setGenerating] = useState(false);
  const improveSummary = async () => {
    const content = `Designation: ${profileData.designation || ""}\nCurrent summary: ${profileData.summary || ""}`.trim();
    if (content.length < 20 || !profileData.summary?.trim()) return toast.error("Add a short draft summary first.");
    setGenerating(true);
    try {
      const { data } = await axiosInstance.post(API_PATHS.AI.SUGGEST, { type: "summary", content, jobTitle: profileData.designation || "" });
      updateSection("summary", data.suggestion);
      toast.success("Summary improved");
    } catch (error) {
      toast.error(error.response?.data?.message || "AI writing is unavailable right now.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="px-5 pt-5">
      <h2 className="text-lg font-semibold text-primary-black">
        Personal Information
      </h2>
      <div className="mt-4">
        <ProfilePhotoSelector
          image={profileData?.profileImg || profileData?.profilePreviewUrl}
          setImage={(value) => updateSection("profileImg", value)}
          preview={profileData?.profilePreviewUrl}
          setPreview={(value) => updateSection("profilePreviewUrl", value)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            value={profileData.fullName || ""}
            onChange={(e) => updateSection("fullName", e.target.value)}
            placeholder="John"
            type="text"
          />

          <Input
            label="Designation"
            value={profileData.designation || ""}
            onChange={(e) => updateSection("designation", e.target.value)}
            placeholder="Software Engineer"
            type="text"
          />
          <div className="col-span-2 mt-3">
            <div className="flex items-center justify-between gap-3"><label className="text-xs font-medium text-primary-black">Summary</label><button type="button" onClick={improveSummary} disabled={generating} className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-slate-950"><LuSparkles /> {generating ? "Improving…" : "Improve with AI"}</button></div>
            <textarea
              placeholder="Short Introduction about yourself"
              value={profileData.summary || ""}
              onChange={(e) => updateSection("summary", e.target.value)}
              rows={4}
              className="form-input"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileInfoForm;
