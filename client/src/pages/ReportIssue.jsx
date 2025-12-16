import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function ReportIssue() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Road");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/issues",
        { title, description, category },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/citizen");
    } catch (error) {
      alert("Failed to submit issue");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex justify-center items-center">
      <div className="bg-slate-800 p-6 rounded-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Report an Issue</h2>

        <input
          className="w-full mb-3 p-2 bg-slate-700 rounded"
          placeholder="Title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="w-full mb-3 p-2 bg-slate-700 rounded"
          placeholder="Description"
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          className="w-full mb-4 p-2 bg-slate-700 rounded"
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Road</option>
          <option>Water</option>
          <option>Electricity</option>
          <option>Garbage</option>
          <option>Other</option>
        </select>

        <button
          onClick={handleSubmit}
          className="w-full bg-emerald-500 py-2 rounded"
        >
          Submit Issue
        </button>
      </div>
    </div>
  );
}

export default ReportIssue;
