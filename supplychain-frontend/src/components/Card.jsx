import React from "react";

export const Card = ({ title, children }) => (
  <div className="bg-white shadow rounded p-4 mb-8">
    <h2 className="text-lg font-semibold mb-4">{title}</h2>
    {children}
  </div>
);
