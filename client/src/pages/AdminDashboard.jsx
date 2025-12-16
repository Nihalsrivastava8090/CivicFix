import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await API.get("/issues/all", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setIssues(res.data);
      } catch (error) {
        console.error("Admin fetch failed");
      }
    };

    fetchIssues();
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid gap-4">
        {issues.map((issue) => (
          <div
            key={issue._id}
            className="bg-slate-800 p-4 rounded"
          >
            <h2 className="font-semibold">{issue.title}</h2>
            <p className="text-gray-300">{issue.description}</p>
            <p className="text-sm text-gray-400">
              Status: {issue.status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
