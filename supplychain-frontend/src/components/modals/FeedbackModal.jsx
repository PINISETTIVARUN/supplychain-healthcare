import React, { useState } from "react";
import api from "../../api";

export const FeedbackModal = ({ onClose }) => {
  const [form, setForm] = useState({
    category: "UI/UX",
    title: "",
    message: "",
    rating: 5,
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.message) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      await api.post("/feedback", {
        ...form,
        page: window.location.pathname,
      });

      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
        setForm({
          category: "UI/UX",
          title: "",
          message: "",
          rating: 5,
        });
      }, 2000);
    } catch (error) {
      alert("Error submitting feedback");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-96 max-h-96 overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4">📋 Send Feedback</h2>

        {success ? (
          <div className="bg-green-100 text-green-700 p-4 rounded text-center">
            <p className="font-semibold">Thank you for your feedback! 🙏</p>
            <p className="text-sm">We appreciate your input.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">
                Category
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="border rounded px-3 py-2 w-full"
              >
                <option value="Performance">Performance</option>
                <option value="UI/UX">UI/UX</option>
                <option value="Feature Request">Feature Request</option>
                <option value="Bug Report">Bug Report</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Title</label>
              <input
                type="text"
                name="title"
                placeholder="Brief title"
                value={form.title}
                onChange={handleChange}
                className="border rounded px-3 py-2 w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">
                Message
              </label>
              <textarea
                name="message"
                placeholder="Detailed feedback..."
                value={form.message}
                onChange={handleChange}
                rows="4"
                className="border rounded px-3 py-2 w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">
                Rating: {form.rating}/5
              </label>
              <input
                type="range"
                name="rating"
                min="1"
                max="5"
                value={form.rating}
                onChange={handleChange}
                className="w-full"
              />
            </div>

            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Feedback"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
