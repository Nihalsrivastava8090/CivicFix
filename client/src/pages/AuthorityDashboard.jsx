import { useEffect, useState } from "react";
import API from "../services/api";
import StatusTimeline from "../components/StatusTimeline";

function AuthorityDashboard() {
  const [issues, setIssues] = useState([]);

  const fetchIssues = async () => {
    const token = localStorage.getItem("token");

    const res = await API.get("/issues/all", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setIssues(res.data);
  };

  const updateStatus = async (id, status) => {
    const token = localStorage.getItem("token");

    await API.put(
      `/issues/${id}/status`,
      { status },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchIssues();
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-6">
        Authority Dashboard
      </h1>

      <div className="grid gap-4">
        {issues.map((issue) => (
          <div
            key={issue._id}
            className="bg-slate-800 p-5 rounded-lg"
          >
            <h2 className="font-semibold text-lg">
              {issue.title}
            </h2>

            <p className="text-gray-300 mt-1">
              {issue.description}
            </p>

            <p className="text-sm text-gray-400 mt-1">
              Reported by: {issue.reportedBy?.name}
            </p>

            <StatusTimeline status={issue.status} />

            <div className="flex gap-3 mt-4">
              <button
                onClick={() =>
                  updateStatus(issue._id, "In Progress")
                }
                className="bg-blue-500 px-3 py-1 rounded text-sm"
              >
                In Progress
              </button>

              <button
                onClick={() =>
                  updateStatus(issue._id, "Resolved")
                }
                className="bg-emerald-500 px-3 py-1 rounded text-sm"
              >
                Resolved
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AuthorityDashboard;
