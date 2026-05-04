import React from "react";
import { useNavigate } from "react-router-dom";

export const Header = () => {
  const nav = useNavigate();

  const logout = () => {
    localStorage.clear();
    nav("/auth");
  };

  return (
    <div className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center">
      <div>
        <h1 className="text-xl font-bold">Healthcare Supply Chain Hub</h1>
        <p className="text-sm text-slate-300">Hospital Operations Dashboard</p>
      </div>

      <button
        onClick={logout}
        className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  );
};
