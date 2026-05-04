import React, { useState } from "react";
import api from "../../api";
import { Card } from "../../components/Card";

export const AddSupplierPage = () => {
  const [form, setForm] = useState({
    name: "",
    onTimeRate: "",
    delayRate: "",
    qualityScore: "",
    riskLevel: "Low",
  });

  const submit = async () => {
    await api.post("/suppliers", {
      ...form,
      onTimeRate: Number(form.onTimeRate),
      delayRate: Number(form.delayRate),
      qualityScore: Number(form.qualityScore),
    });
    alert("Supplier Added");
  };

  return (
    <Card title="Add Supplier">
      {["name", "onTimeRate", "delayRate", "qualityScore"].map((f) => (
        <input
          key={f}
          placeholder={f}
          className="border p-2 w-full mb-3"
          onChange={(e) => setForm((s) => ({ ...s, [f]: e.target.value }))}
        />
      ))}

      <select
        className="border p-2 w-full mb-4"
        onChange={(e) => setForm((s) => ({ ...s, riskLevel: e.target.value }))}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button
        onClick={submit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add Supplier
      </button>
    </Card>
  );
};
