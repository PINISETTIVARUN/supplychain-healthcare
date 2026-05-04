import React, { useEffect, useState } from "react";
import api from "../api";
import { Card } from "../components/Card";
import { AddOrderModal } from "../components/modals/AddOrderModal";

export const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const fetchOrders = () => {
    api.get("/orders").then((res) => setOrders(res.data));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleAddOrder = () => {
    setShowModal(false);
    fetchOrders();
  };

  return (
    <>
      <Card title="🚚 Procurement Orders">
        <div className="mb-4 flex justify-end">
          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            + Add Order
          </button>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-200">
            <tr>
              <th className="p-2">Order ID</th>
              <th className="p-2">Medical Item</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id} className="border-t">
                <td className="p-2">{o.orderId}</td>
                <td className="p-2">{o.product}</td>
                <td className="p-2 font-semibold">{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      {showModal && (
        <AddOrderModal
          onClose={() => setShowModal(false)}
          onSuccess={handleAddOrder}
        />
      )}
    </>
  );
};
