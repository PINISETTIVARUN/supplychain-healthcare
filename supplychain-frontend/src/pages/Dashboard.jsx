import React, { useEffect, useState } from "react";
import api from "../api";
import { Card } from "../components/Card";
import { InventoryBarChart, OrderPieChart } from "../components/Charts";

export const Dashboard = () => {
  const [kpis, setKpis] = useState({});
  const [alerts, setAlerts] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const load = async () => {
      const k = await api.get("/kpis");
      const a = await api.get("/alerts");
      const i = await api.get("/inventory");
      const o = await api.get("/orders");

      setKpis(k.data);
      setAlerts(a.data);
      setInventory(i.data);
      setOrders(o.data);
    };
    load();
  }, []);

  const lowStockItems = inventory.filter((p) => p.stock < p.reorderLevel);

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Kpi title="Medical Items" value={kpis.totalProducts} color="blue" />
        <Kpi title="Low Stock Risks" value={kpis.lowStock} color="red" />
        <Kpi
          title="Procurement Orders"
          value={kpis.totalOrders}
          color="green"
        />
        <Kpi
          title="Delayed Deliveries"
          value={kpis.delayedOrders}
          color="orange"
        />
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="🏥 Inventory by Hospital">
          <InventoryBarChart data={inventory} />
        </Card>

        <Card title="📦 Procurement Pipeline Status">
          <OrderPieChart orders={orders} />
        </Card>
      </div>

      {/* STATUS TABLES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LOW STOCK */}
        <Card title="🚨 Critical Medical Stock">
          <table className="w-full text-left">
            <thead className="bg-slate-200">
              <tr>
                <th className="p-2">Item</th>
                <th className="p-2">Hospital</th>
                <th className="p-2">Stock</th>
              </tr>
            </thead>
            <tbody>
              {lowStockItems.map((p) => (
                <tr key={p._id} className="border-t text-red-700">
                  <td className="p-2">{p.name}</td>
                  <td className="p-2">{p.warehouse}</td>
                  <td className="p-2 font-bold">{p.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* RECENT ORDERS */}
        <Card title="🕒 Recent Procurement Orders">
          <table className="w-full text-left">
            <thead className="bg-slate-200">
              <tr>
                <th className="p-2">Order</th>
                <th className="p-2">Item</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => (
                <tr key={o._id} className="border-t">
                  <td className="p-2">{o.orderId}</td>
                  <td className="p-2">{o.product}</td>
                  <td className="p-2">
                    <StatusBadge status={o.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      {/* ALERTS */}
      <Card title="⚠ System Alerts">
        <ul className="list-disc pl-5 space-y-1">
          {alerts.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
};

/* ===== KPI CARD ===== */

const Kpi = ({ title, value, color }) => {
  const map = {
    blue: "text-blue-700",
    red: "text-red-700",
    green: "text-green-700",
    orange: "text-orange-700",
  };

  return (
    <div className="bg-white shadow rounded p-4">
      <p className="text-sm text-slate-500">{title}</p>
      <p className={`text-3xl font-bold ${map[color]}`}>{value ?? 0}</p>
    </div>
  );
};

/* ===== STATUS BADGE ===== */

const StatusBadge = ({ status }) => {
  const map = {
    Placed: "bg-gray-200 text-gray-700",
    Shipped: "bg-blue-100 text-blue-700",
    Delivered: "bg-green-100 text-green-700",
    Delayed: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-semibold ${map[status]}`}
    >
      {status}
    </span>
  );
};
