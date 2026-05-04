import React, { useEffect, useState } from "react";
import api from "../../api";
import { Card } from "../../components/Card";

export const AddOrderPage = () => {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    api.get("/inventory").then((res) => setProducts(res.data));
  }, []);

  const submit = async () => {
    await api.post("/orders", { product, quantity: Number(qty) });
    alert("Order Created");
  };

  return (
    <Card title="Create New Order">
      <select
        className="border p-2 w-full mb-4"
        onChange={(e) => setProduct(e.target.value)}
      >
        <option value="">Select Product</option>
        {products.map((p) => (
          <option key={p._id}>{p.name}</option>
        ))}
      </select>

      <input
        type="number"
        min="1"
        className="border p-2 w-full mb-4"
        value={qty}
        onChange={(e) => setQty(e.target.value)}
      />

      <button
        onClick={submit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Create Order
      </button>
    </Card>
  );
};
