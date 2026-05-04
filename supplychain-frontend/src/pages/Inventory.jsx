import React, { useEffect, useState } from "react";
import api from "../api";
import { Card } from "../components/Card";
import { AddProductModal } from "../components/modals/AddProductModal";

export const Inventory = () => {
  const [inventory, setInventory] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const fetchInventory = () => {
    api.get("/inventory").then((res) => setInventory(res.data));
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleAddProduct = () => {
    setShowModal(false);
    fetchInventory();
  };

  return (
    <>
      <Card title="🏥 Medical Inventory by Hospital">
        <div className="mb-4 flex justify-end">
          <button
            onClick={() => setShowModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            + Add Product
          </button>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-200">
            <tr>
              <th className="p-2">Medical Item</th>
              <th className="p-2">Hospital / Clinic</th>
              <th className="p-2">Stock</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((p) => (
              <tr key={p._id} className="border-t">
                <td className="p-2">{p.name}</td>
                <td className="p-2">{p.warehouse}</td>
                <td
                  className={`p-2 font-bold ${p.stock < p.reorderLevel ? "text-red-600" : ""}`}
                >
                  {p.stock}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      {showModal && (
        <AddProductModal
          onClose={() => setShowModal(false)}
          onSuccess={handleAddProduct}
        />
      )}
    </>
  );
};
