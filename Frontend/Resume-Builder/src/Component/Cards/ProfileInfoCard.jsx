import React, { useContext } from "react";
import { UserContext } from "../../Context/UserContext";
import { useNavigate } from "react-router-dom";

const ProfileInfoCard = ({ compact = false }) => {
  const { user, clearUser, loading } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    clearUser();
    navigate("/");
  };

  if (loading) {
    return <div className="text-xs text-slate-500">Loading…</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="flex items-center gap-3">
      <div className="grid size-9 shrink-0 place-items-center bg-slate-950 text-sm font-semibold text-white">
        {user.name?.trim()?.[0]?.toUpperCase() || "U"}
      </div>
      {!compact && <div className="min-w-0">
        <div className="truncate text-sm font-semibold">{user.name || ""}</div>
        <button
          onClick={handleLogout}
          className="mt-0.5 text-xs font-medium text-slate-500 hover:text-accent"
        >
          Logout
        </button>
      </div>}
    </div>
  );
};

export default ProfileInfoCard;
