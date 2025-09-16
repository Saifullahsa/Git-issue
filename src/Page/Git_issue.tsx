import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function GitIssue() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  
  const API = "https://git-node-js.onrender.com";
  const navigate = useNavigate();

  async function createIssue(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return alert("Title required");
    setLoading(true);
    try {
      await axios.post(`${API}/issue`, { title, body });
      setTitle("");
      setBody("");
      alert("Issue created!");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-black text-gray-100 flex flex-col items-center py-10 px-4">

          <div className="flex justify-around items-center mb-6 w-full max-w-2xl">
      <h1 className="text-3xl font-bold text-white mb-8 tracking-wide">
        GitHub Issue Manager
      </h1>
      <button
        onClick={() => navigate("/issues")}
        className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white font-semibold float-right border-2"
      >
        All Issues
      </button>
       </div>

      <form
        onSubmit={createIssue}
        className="w-full max-w-xl bg-gray-900 rounded-2xl shadow-lg p-6 mb-8"
      >
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Issue Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-gray-800 border border-gray-700 text-gray-100 focus:ring-2 focus:ring-indigo-500"
          placeholder="Enter issue title"
        />

        <label className="block text-sm font-medium text-gray-300 mb-2">
          Issue Body
        </label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="w-full p-3 h-28 rounded-lg bg-gray-800 border border-gray-700 text-gray-100 focus:ring-2 focus:ring-indigo-500"
          placeholder="Describe the issue"
        />

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-600 text-white font-semibold py-3 rounded-lg"
        >
          {loading ? "Creating…" : "Create Issue"}
        </button>
      </form>
    </div>
  );
}
