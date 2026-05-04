import React, { useEffect, useState } from "react";
import api from "../../api";

export const AddOrderModal = ({ onClose }) => {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    api.get("/inventory").then((res) => setProducts(res.data));
  }, []);

  const submit = async () => {
    if (!product || !qty) {
      alert("Please fill in all fields");
      return;
    }

    try {
      await api.post("/orders", {
        product,
        quantity: Number(qty),
      });

      alert("Order Created");
      onClose();
      window.location.reload();
    } catch (err) {
      alert(err.response?.data?.msg || "Failed to create order");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded w-96">
        <h2 className="text-lg font-semibold mb-4">Create Order</h2>

        <select
          className="border w-full mb-3 p-2 rounded"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        >
          <option value="">Select Product</option>
          {products.map((p) => (
            <option key={p._id} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          className="border w-full mb-4 p-2 rounded"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border rounded">
            Cancel
          </button>
          <button
            onClick={submit}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
};
