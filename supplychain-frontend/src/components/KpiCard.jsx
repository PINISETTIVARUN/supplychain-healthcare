import React from "react";

export const KpiCard = ({ title, value, color = "blue" }) => {
  const map = {
    blue: "text-blue-700",
    red: "text-red-700",
    orange: "text-orange-700",
  };

  return (
    <div className="bg-white shadow rounded p-4">
      <p className="text-sm text-slate-500">{title}</p>
      <p className={`text-3xl font-bold ${map[color]}`}>{value ?? "-"}</p>
    </div>
  );
};
