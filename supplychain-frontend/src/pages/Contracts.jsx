import React, { useEffect, useState } from "react";
import api from "../api";
import { Card } from "../components/Card";

export const Contracts = () => {
  const [contracts, setContracts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    contractId: "",
    supplier: "",
    material: "",
    startDate: "",
    endDate: "",
    unitPrice: "",
    minimumOrderQuantity: "",
    deliveryLeadDays: "",
    paymentTerms: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [contractsRes, suppliersRes, productsRes] = await Promise.all([
        api.get("/contracts"),
        api.get("/suppliers"),
        api.get("/inventory"),
      ]);
      setContracts(contractsRes.data);
      setSuppliers(suppliersRes.data);
      setProducts(productsRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.supplier ||
      !formData.material ||
      !formData.startDate ||
      !formData.endDate ||
      !formData.unitPrice ||
      !formData.deliveryLeadDays
    ) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      // Auto-generate contractId
      const contractId = "CTR-" + Date.now();

      await api.post("/contracts", {
        ...formData,
        contractId,
        supplier: formData.supplier,
        material: formData.material,
        unitPrice: Number(formData.unitPrice),
        minimumOrderQuantity: Number(formData.minimumOrderQuantity) || 1,
        deliveryLeadDays: Number(formData.deliveryLeadDays),
      });

      alert("Contract created successfully!");
      await fetchData();
      setShowModal(false);
      setFormData({
        contractId: "",
        supplier: "",
        material: "",
        startDate: "",
        endDate: "",
        unitPrice: "",
        minimumOrderQuantity: "",
        deliveryLeadDays: "",
        paymentTerms: "",
      });
    } catch (error) {
      alert(error.response?.data?.error || "Error creating contract");
      console.error("Error creating contract:", error);
    }
  };

  const handleDelete = async (contractId) => {
    if (window.confirm("Are you sure you want to delete this contract?")) {
      try {
        await api.delete(`/contracts/${contractId}`);
        await fetchData();
      } catch (error) {
        console.error("Error deleting contract:", error);
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Expired":
        return "bg-red-100 text-red-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Terminated":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-blue-100 text-blue-800";
    }
  };

  const daysUntilExpiry = (endDate) => {
    const today = new Date();
    const expiry = new Date(endDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (loading) {
    return <div className="text-center py-8">Loading contracts...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Supplier Contracts</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + New Contract
        </button>
      </div>

      {/* Add Contract Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">Add New Contract</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Contract ID"
                    value={formData.contractId}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contractId: e.target.value,
                      })
                    }
                    required
                    className="border rounded px-3 py-2"
                  />
                  <select
                    value={formData.supplier}
                    onChange={(e) =>
                      setFormData({ ...formData, supplier: e.target.value })
                    }
                    required
                    className="border rounded px-3 py-2"
                  >
                    <option value="">Select Supplier</option>
                    {suppliers.map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.name}
                      </option>
                    ))}
                  </select>

                  <select
                    value={formData.material}
                    onChange={(e) =>
                      setFormData({ ...formData, material: e.target.value })
                    }
                    required
                    className="border rounded px-3 py-2"
                  >
                    <option value="">Select Material</option>
                    {products.map((p) => (
                      <option key={p._id} value={p._id}>
                        {p.name}
                      </option>
                    ))}
                  </select>

                  <input
                    type="number"
                    placeholder="Unit Price"
                    value={formData.unitPrice}
                    onChange={(e) =>
                      setFormData({ ...formData, unitPrice: e.target.value })
                    }
                    required
                    className="border rounded px-3 py-2"
                  />

                  <input
                    type="date"
                    placeholder="Start Date"
                    value={formData.startDate}
                    onChange={(e) =>
                      setFormData({ ...formData, startDate: e.target.value })
                    }
                    required
                    className="border rounded px-3 py-2"
                  />

                  <input
                    type="date"
                    placeholder="End Date"
                    value={formData.endDate}
                    onChange={(e) =>
                      setFormData({ ...formData, endDate: e.target.value })
                    }
                    required
                    className="border rounded px-3 py-2"
                  />

                  <input
                    type="number"
                    placeholder="Minimum Order Quantity"
                    value={formData.minimumOrderQuantity}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        minimumOrderQuantity: e.target.value,
                      })
                    }
                    className="border rounded px-3 py-2"
                  />

                  <input
                    type="number"
                    placeholder="Delivery Lead Days"
                    value={formData.deliveryLeadDays}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        deliveryLeadDays: e.target.value,
                      })
                    }
                    required
                    className="border rounded px-3 py-2"
                  />
                </div>

                <input
                  type="text"
                  placeholder="Payment Terms (e.g., Net 30)"
                  value={formData.paymentTerms}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      paymentTerms: e.target.value,
                    })
                  }
                  className="border rounded px-3 py-2 w-full"
                />

                <div className="flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 border rounded hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Create Contract
                  </button>
                </div>
              </form>
            </div>
          </Card>
        </div>
      )}

      {/* Contracts Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-4 py-2 text-left">Contract ID</th>
                <th className="px-4 py-2 text-left">Supplier</th>
                <th className="px-4 py-2 text-left">Material</th>
                <th className="px-4 py-2 text-left">Unit Price</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Expires In</th>
                <th className="px-4 py-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {contracts.map((contract) => (
                <tr key={contract._id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2 font-semibold">
                    {contract.contractId}
                  </td>
                  <td className="px-4 py-2">
                    {contract.supplier?.name || "N/A"}
                  </td>
                  <td className="px-4 py-2">
                    {contract.material?.name || "N/A"}
                  </td>
                  <td className="px-4 py-2 font-semibold">
                    ${contract.unitPrice}
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                        contract.status,
                      )}`}
                    >
                      {contract.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className={
                        daysUntilExpiry(contract.endDate) <= 30
                          ? "text-red-600 font-semibold"
                          : ""
                      }
                    >
                      {daysUntilExpiry(contract.endDate)} days
                    </span>
                  </td>
                  <td className="px-4 py-2 text-center">
                    <button
                      onClick={() => handleDelete(contract._id)}
                      className="text-red-600 hover:text-red-800 font-semibold"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {contracts.length === 0 && (
        <Card className="text-center py-8">
          <p className="text-gray-500">
            No contracts found. Create one to get started!
          </p>
        </Card>
      )}
    </div>
  );
};

export default Contracts;
