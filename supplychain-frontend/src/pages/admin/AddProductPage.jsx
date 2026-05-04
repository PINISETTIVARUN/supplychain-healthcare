import React, { useState } from "react";
import api from "../../api";
import { Card } from "../../components/Card";

export const AddProductPage = () => {
  const [form, setForm] = useState({
    name: "",
    warehouse: "",
    stock: "",
    reorderLevel: "",
  });

  const submit = async () => {
    await api.post("/inventory", {
      ...form,
      stock: Number(form.stock),
      reorderLevel: Number(form.reorderLevel),
    });
    alert("Product Added");
  };

  return (
    <Card title="Add Product">
      {["name", "warehouse", "stock", "reorderLevel"].map((f) => (
        <input
          key={f}
          placeholder={f}
          className="border p-2 w-full mb-3"
          onChange={(e) => setForm((s) => ({ ...s, [f]: e.target.value }))}
        />
      ))}

      <button
        onClick={submit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add Product
      </button>
    </Card>
  );
};
