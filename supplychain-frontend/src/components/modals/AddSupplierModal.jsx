import React, { useState } from "react";
import api from "../../api";

export const AddSupplierModal = ({ onClose }) => {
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
    onClose();
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded w-96">
        <h2 className="text-lg font-semibold mb-4">Add Supplier</h2>

        {["name", "onTimeRate", "delayRate", "qualityScore"].map((f) => (
          <input
            key={f}
            placeholder={f}
            className="border w-full p-2 mb-2 rounded"
            onChange={(e) => setForm((s) => ({ ...s, [f]: e.target.value }))}
          />
        ))}

        <select
          className="border w-full p-2 mb-4 rounded"
          onChange={(e) =>
            setForm((s) => ({ ...s, riskLevel: e.target.value }))
          }
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="border px-4 py-2 rounded">
            Cancel
          </button>
          <button
            onClick={submit}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};
