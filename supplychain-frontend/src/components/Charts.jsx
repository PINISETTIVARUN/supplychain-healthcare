import React from "react";
import { Bar, Pie } from "react-chartjs-2";
import "chart.js/auto";

/* ================= BAR CHART ================= */
export function InventoryBarChart({ data }) {
  if (!data || data.length === 0) return <p>No inventory data</p>;

  const hospitalStock = {};
  data.forEach((item) => {
    hospitalStock[item.warehouse] =
      (hospitalStock[item.warehouse] || 0) + item.stock;
  });

  return (
    <div className="h-64">
      <Bar
        data={{
          labels: Object.keys(hospitalStock),
          datasets: [
            {
              label: "Medical Stock Units",
              data: Object.values(hospitalStock),
              backgroundColor: "#2563eb",
            },
          ],
        }}
        options={{ maintainAspectRatio: false }}
      />
    </div>
  );
}

/* ================= PIE CHART ================= */
export function OrderPieChart({ orders }) {
  if (!orders || orders.length === 0) return <p>No order data</p>;

  const statusCount = { Placed: 0, Shipped: 0, Delivered: 0, Delayed: 0 };
  orders.forEach((o) => statusCount[o.status]++);

  return (
    <div className="h-64 flex justify-center">
      <Pie
        data={{
          labels: Object.keys(statusCount),
          datasets: [
            {
              data: Object.values(statusCount),
              backgroundColor: ["#94a3b8", "#3b82f6", "#22c55e", "#ef4444"],
            },
          ],
        }}
        options={{ maintainAspectRatio: false }}
      />
    </div>
  );
}
