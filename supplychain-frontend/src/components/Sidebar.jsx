import React from "react";
import { NavLink } from "react-router-dom";

export const Sidebar = () => {
  const link = "block px-4 py-2 rounded hover:bg-blue-100";
  const userRole = localStorage.getItem("role");

  return (
    <aside className="w-64 bg-white shadow-md p-4">
      <h2 className="font-bold mb-4 text-lg">Hospital Dashboard</h2>

      <NavLink to="/" className={link}>
        📊 Overview
      </NavLink>
      <NavLink to="/inventory" className={link}>
        🏥 Medical Inventory
      </NavLink>
      <NavLink to="/orders" className={link}>
        🚚 Procurement Orders
      </NavLink>
      <NavLink to="/suppliers" className={link}>
        🏭 Medical Vendors
      </NavLink>
      <NavLink to="/reports" className={link}>
        📄 Compliance Reports
      </NavLink>
      <NavLink to="/alerts" className={link}>
        🚨 Alert Management
      </NavLink>
      {userRole === "admin" && (
        <NavLink to="/feedback" className={link}>
          💬 User Feedback
        </NavLink>
      )}
    </aside>
  );
};
