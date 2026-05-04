import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import { FeedbackModal } from "./components/modals/FeedbackModal";

export const Layout = () => {
  const [showFeedback, setShowFeedback] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex flex-1">
        <Sidebar />
        <div className="flex-1 p-6 bg-slate-100 relative">
          <Outlet />

          {/* Feedback Button */}
          <button
            onClick={() => setShowFeedback(true)}
            className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition"
            title="Send feedback"
          >
            💬
          </button>

          {/* Feedback Modal */}
          {showFeedback && (
            <FeedbackModal onClose={() => setShowFeedback(false)} />
          )}
        </div>
      </div>
    </div>
  );
};
