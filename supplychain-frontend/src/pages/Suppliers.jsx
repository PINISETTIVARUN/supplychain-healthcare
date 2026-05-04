import React, { useEffect, useState } from "react";
import api from "../api";
import { Card } from "../components/Card";

export const Suppliers = () => {
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => {
    api.get("/suppliers").then((res) => setSuppliers(res.data));
  }, []);

  return (
    <Card title="🏭 Medical Vendor Performance">
      <table className="w-full text-left">
        <thead className="bg-slate-200">
          <tr>
            <th className="p-2">Vendor</th>
            <th className="p-2">On-Time %</th>
            <th className="p-2">Quality</th>
            <th className="p-2">Risk</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.map((s) => (
            <tr key={s._id} className="border-t">
              <td className="p-2">{s.name}</td>
              <td className="p-2">{s.onTimeRate}%</td>
              <td className="p-2">{s.qualityScore}/10</td>
              <td className="p-2 font-bold">{s.riskLevel}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
};
