import React from "react";

export const StatusBadge = ({ status }) => {
  const map = {
    Delivered: "bg-green-100 text-green-700",
    Delayed: "bg-red-100 text-red-700",
    Shipped: "bg-blue-100 text-blue-700",
    Placed: "bg-gray-200 text-gray-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-semibold ${map[status]}`}
    >
      {status}
    </span>
  );
};
