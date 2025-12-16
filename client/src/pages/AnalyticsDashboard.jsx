import { useEffect, useState } from "react";
import API from "../services/api";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444"];

function AnalyticsDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      const token = localStorage.getItem("token");

      const res = await API.get("/issues/analytics", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setData(res.data);
    };

    fetchAnalytics();
  }, []);

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        Loading analytics...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-6">
        City Analytics Dashboard
      </h1>

      {/* KPI */}
      <div className="bg-slate-800 p-6 rounded-lg mb-8">
        <h2 className="text-lg">Total Issues</h2>
        <p className="text-4xl font-bold text-emerald-400">
          {data.totalIssues}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Status Chart */}
        <div className="bg-slate-800 p-4 rounded-lg">
          <h2 className="mb-4 font-semibold">
            Issues by Status
          </h2>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={data.statusStats}
                dataKey="count"
                nameKey="_id"
                outerRadius={80}
                label
              >
                {data.statusStats.map((_, i) => (
                  <Cell
                    key={i}
                    fill={COLORS[i % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Category Chart */}
        <div className="bg-slate-800 p-4 rounded-lg">
          <h2 className="mb-4 font-semibold">
            Issues by Category
          </h2>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={data.categoryStats}
                dataKey="count"
                nameKey="_id"
                outerRadius={80}
                label
              >
                {data.categoryStats.map((_, i) => (
                  <Cell
                    key={i}
                    fill={COLORS[i % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;
