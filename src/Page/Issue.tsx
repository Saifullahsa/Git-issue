import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface Issue {
  number: number;
  title: string;
  state: string;
  html_url: string;
  body?: string;
}

export default function IssueList() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [editingIssue, setEditingIssue] = useState<Issue | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");
  const [loading, setLoading] = useState(false);

  const API = "https://git-node-js.onrender.com";
  const navigate = useNavigate();

  async function fetchIssues() {
    setLoading(true);
    try {
      const res = await axios.get<Issue[]>(`${API}/issues`);
      setIssues(res.data);
    } catch (error) {
      console.error("Failed to fetch issues:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchIssues();
  }, []);

  async function changeState(number: number, action: "close" | "open") {
    try {
      await axios.patch(`${API}/issue/${number}/${action}`);
      fetchIssues();
    } catch (error) {
      console.error(`Failed to ${action} issue #${number}:`, error);
    }
  }

  async function saveIssue() {
    if (!editingIssue) return;
    try {
      await axios.put(`${API}/issue/${editingIssue.number}`, {
        title: editTitle,
        body: editBody,
      });
      setEditingIssue(null);
      fetchIssues();
    } catch (error) {
      console.error("Failed to save issue:", error);
    }
  }

  function updateIssue(issue: Issue) {
    setEditingIssue(issue);
    setEditTitle(issue.title);
    setEditBody(issue.body || "");
  }

  return (
    <div className="min-h-screen bg-black text-gray-100 flex flex-col items-center py-10 px-4">
      <div className="flex justify-between items-center mb-6 w-full max-w-2xl">
        <h2 className="text-3xl font-bold text-white">All Issues</h2>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white font-semibold transition-colors duration-200 border-2"
        >
          Home
        </button>
      </div>

      <div className="w-full max-w-2xl space-y-5">
        {loading && (
          <div className="w-full text-center text-gray-300 my-6">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mx-auto mb-2"></div>
            Loading issues…
          </div>
        )}

        {!loading &&
          issues.map((issue) => (
            <div
              key={issue.number}
              className="bg-gray-900 border border-gray-800 rounded-xl p-5 shadow-md hover:shadow-lg"
            >
              <a
                href={issue.html_url}
                target="_blank"
                rel="noreferrer"
                className="text-lg font-bold text-indigo-400 hover:underline"
              >
                #{issue.number} {issue.title}
              </a>
              <p className="text-md text-gray-400 mt-1 mb-4">
                Body: {issue.body}
              </p>
              <p className="text-sm text-gray-400 mt-1 mb-4">
                Status:{" "}
                <span
                  className={
                    issue.state === "open"
                      ? "text-green-400 font-medium"
                      : "text-red-400 font-medium"
                  }
                >
                  {issue.state}
                </span>
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => updateIssue(issue)}
                  className="px-4 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-black font-semibold"
                >
                  Edit
                </button>
                {issue.state === "open" ? (
                  <button
                    onClick={() => changeState(issue.number, "close")}
                    className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold"
                  >
                    Close
                  </button>
                ) : (
                  <button
                    onClick={() => changeState(issue.number, "open")}
                    className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold"
                  >
                    Reopen
                  </button>
                )}
              </div>
            </div>
          ))}
      </div>

      {editingIssue && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-xl w-full max-w-md shadow-xl">
            <h3 className="text-xl font-bold mb-4 text-white">
              Edit Issue #{editingIssue.number}
            </h3>

            <label className="block mb-3">
              <span className="text-gray-300 text-sm">Title</span>
              <input
                className="w-full mt-1 p-2 rounded bg-gray-700 text-white"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
            </label>

            <label className="block mb-4">
              <span className="text-gray-300 text-sm">Body</span>
              <textarea
                className="w-full mt-1 p-2 rounded bg-gray-700 text-white"
                rows={4}
                value={editBody}
                onChange={(e) => setEditBody(e.target.value)}
              />
            </label>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setEditingIssue(null)}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded text-white"
              >
                Cancel
              </button>
              <button
                onClick={saveIssue}
                className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
