import React, { useState } from "react";
import api from "../../api";

export const AddProductModal = ({ onClose }) => {
  const [form, setForm] = useState({
    name: "",
    warehouse: "",
    stock: "",
    reorderLevel: "",
  });

  const submit = async () => {
    if (!form.name || !form.warehouse || !form.stock || !form.reorderLevel) {
      alert("Please fill in all fields");
      return;
    }

    try {
      // Auto-generate materialCode from name
      const materialCode =
        form.name.toUpperCase().replace(/\s+/g, "-") + "-" + Date.now();

      await api.post("/inventory", {
        ...form,
        materialCode,
        stock: Number(form.stock),
        reorderLevel: Number(form.reorderLevel),
      });

      alert("Product Added");
      onClose();
      window.location.reload();
    } catch (err) {
      alert(err.response?.data?.msg || "Failed to add product");
    }
  };

  return (
    <Modal title="Add Product" onClose={onClose}>
      <Input label="Name" v={form.name} f="name" set={setForm} />
      <Input label="Warehouse" v={form.warehouse} f="warehouse" set={setForm} />
      <Input label="Stock" v={form.stock} f="stock" set={setForm} />
      <Input
        label="Reorder Level"
        v={form.reorderLevel}
        f="reorderLevel"
        set={setForm}
      />

      <ActionBtn onClick={submit} />
    </Modal>
  );
};

const Modal = ({ title, children, onClose }) => (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded w-96">
      <h2 className="text-lg font-semibold mb-4">{title}</h2>
      {children}
      <div className="flex justify-end mt-4 gap-2">
        <button onClick={onClose} className="border px-4 py-2 rounded">
          Cancel
        </button>
      </div>
    </div>
  </div>
);

const Input = ({ label, v, f, set }) => (
  <>
    <label className="text-sm">{label}</label>
    <input
      className="border w-full p-2 mb-2 rounded"
      value={v}
      onChange={(e) => set((s) => ({ ...s, [f]: e.target.value }))}
    />
  </>
);

const ActionBtn = ({ onClick }) => (
  <button
    onClick={onClick}
    className="bg-blue-600 text-white w-full py-2 rounded mt-2"
  >
    Submit
  </button>
);
