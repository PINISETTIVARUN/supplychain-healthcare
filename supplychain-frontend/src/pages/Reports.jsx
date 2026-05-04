import React from "react";
import { Card } from "../components/Card";

export const Reports = () => {
  return (
    <Card title="📄 Healthcare Compliance Reports">
      <p>
        Download monthly medical supply utilization and procurement compliance
        reports for hospital management.
      </p>

      <button
        onClick={() => window.open("http://localhost:5000/api/report/monthly")}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Download Monthly Hospital Report
      </button>
    </Card>
  );
};
