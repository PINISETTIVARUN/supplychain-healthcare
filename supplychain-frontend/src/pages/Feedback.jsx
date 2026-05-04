import React, { useEffect, useState } from "react";
import api from "../api";
import { Card } from "../components/Card";

export const Feedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [feedbackRes, statsRes] = await Promise.all([
        api.get("/feedback"),
        api.get("/feedback/stats/summary"),
      ]);
      setFeedbacks(feedbackRes.data);
      setStats(statsRes.data);
    } catch (error) {
      console.error("Error fetching feedback:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/feedback/${id}/status`, { status });
      await fetchData();
    } catch (error) {
      alert("Error updating feedback");
    }
  };

  const deleteFeedback = async (id) => {
    if (window.confirm("Delete this feedback?")) {
      try {
        await api.delete(`/feedback/${id}`);
        await fetchData();
      } catch (error) {
        alert("Error deleting feedback");
      }
    }
  };

  const filteredFeedbacks = feedbacks.filter((fb) => {
    const matchCategory =
      filterCategory === "All" || fb.category === filterCategory;
    const matchStatus = filterStatus === "All" || fb.status === filterStatus;
    return matchCategory && matchStatus;
  });

  const getCategoryColor = (category) => {
    const colors = {
      Performance: "bg-purple-100 text-purple-800",
      "UI/UX": "bg-blue-100 text-blue-800",
      "Feature Request": "bg-green-100 text-green-800",
      "Bug Report": "bg-red-100 text-red-800",
      Other: "bg-gray-100 text-gray-800",
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  const getStatusColor = (status) => {
    const colors = {
      New: "bg-yellow-100 text-yellow-800",
      "In Review": "bg-blue-100 text-blue-800",
      Addressed: "bg-green-100 text-green-800",
      Closed: "bg-gray-100 text-gray-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  if (loading) {
    return <div className="text-center py-8">Loading feedback data...</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">User Feedback & Analytics</h1>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Total Feedback</p>
              <p className="text-3xl font-bold text-blue-600">{stats.total}</p>
            </div>
          </Card>

          <Card className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Average Rating</p>
              <p className="text-3xl font-bold text-yellow-600">
                {stats.averageRating.toFixed(1)} ⭐
              </p>
            </div>
          </Card>

          <Card className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">New Feedback</p>
              <p className="text-3xl font-bold text-red-600">
                {stats.byStatus?.find((s) => s._id === "New")?.count || 0}
              </p>
            </div>
          </Card>

          <Card className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Addressed</p>
              <p className="text-3xl font-bold text-green-600">
                {stats.byStatus?.find((s) => s._id === "Addressed")?.count || 0}
              </p>
            </div>
          </Card>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-4">
        <div>
          <label className="text-sm font-semibold block mb-2">Category</label>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="border rounded px-3 py-2"
          >
            <option value="All">All Categories</option>
            <option value="Performance">Performance</option>
            <option value="UI/UX">UI/UX</option>
            <option value="Feature Request">Feature Request</option>
            <option value="Bug Report">Bug Report</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-semibold block mb-2">Status</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border rounded px-3 py-2"
          >
            <option value="All">All Status</option>
            <option value="New">New</option>
            <option value="In Review">In Review</option>
            <option value="Addressed">Addressed</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Feedback Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-4 py-2 text-left">User</th>
                <th className="px-4 py-2 text-left">Title</th>
                <th className="px-4 py-2 text-left">Category</th>
                <th className="px-4 py-2 text-left">Rating</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Date</th>
                <th className="px-4 py-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFeedbacks.length > 0 ? (
                filteredFeedbacks.map((fb) => (
                  <tr key={fb._id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-2">
                      <div className="text-sm">
                        <p className="font-semibold">{fb.userName}</p>
                        <p className="text-gray-500 text-xs">{fb.userEmail}</p>
                      </div>
                    </td>
                    <td className="px-4 py-2">
                      <div>
                        <p className="font-semibold">{fb.title}</p>
                        <p className="text-gray-600 text-sm truncate">
                          {fb.message}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-2">
                      <span
                        className={`px-3 py-1 rounded text-sm ${getCategoryColor(fb.category)}`}
                      >
                        {fb.category}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-center">
                      {fb.rating ? `${fb.rating} ⭐` : "-"}
                    </td>
                    <td className="px-4 py-2">
                      <select
                        value={fb.status}
                        onChange={(e) => updateStatus(fb._id, e.target.value)}
                        className={`px-2 py-1 rounded text-sm ${getStatusColor(fb.status)}`}
                      >
                        <option value="New">New</option>
                        <option value="In Review">In Review</option>
                        <option value="Addressed">Addressed</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </td>
                    <td className="px-4 py-2 text-sm">
                      {new Date(fb.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-2 text-center">
                      <button
                        onClick={() => deleteFeedback(fb._id)}
                        className="text-red-600 hover:text-red-800 text-sm font-semibold"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-4 py-8 text-center text-gray-500"
                  >
                    No feedback found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Feedback;
