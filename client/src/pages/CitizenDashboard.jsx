import { useEffect, useState } from "react";
import API from "../services/api";
import StatusTimeline from "../components/StatusTimeline";

function CitizenDashboard() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await API.get("/issues/my", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setIssues(res.data);
      } catch (error) {
        console.error("Failed to fetch issues");
      }
    };

    fetchIssues();
  }, []);

  const updateStatusTest = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/issues/${id}/status`,
        { status: "In Progress" },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Refresh issues after update
      const res = await API.get("/issues/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setIssues(res.data);
    } catch (error) {
      alert("Status update failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-6">
        My Reported Issues
      </h1>

      {issues.length === 0 ? (
        <p className="text-gray-400">
          No issues reported yet.
        </p>
      ) : (
        <div className="grid gap-4">
          {issues.map((issue) => (
            <div
              key={issue._id}
              className="bg-slate-800 p-5 rounded-lg shadow"
            >
              {/* Title */}
              <h2 className="text-lg font-semibold">
                {issue.title}
              </h2>

              {/* Description */}
              <p className="text-gray-300 mt-2">
                {issue.description}
              </p>

              {/* Category */}
              <p className="text-sm text-gray-400 mt-1">
                Category: {issue.category}
              </p>

              {/* Status Text */}
              <p className="mt-2 text-sm text-emerald-400">
                Current Status: {issue.status}
              </p>

              {/* Timeline */}
              <StatusTimeline status={issue.status} />

              {/* TEMP TEST BUTTON – PHASE 4 ONLY */}
              {issue.status === "Pending" && (
                <button
                  onClick={() => updateStatusTest(issue._id)}
                  className="mt-4 bg-blue-500 hover:bg-blue-600 px-4 py-1 rounded text-sm"
                >
                  Mark In Progress (Test)
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CitizenDashboard;
