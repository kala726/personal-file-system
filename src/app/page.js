"use client";
import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({ title: "", category: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/files", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      alert("Data Database ekata save una!");
      setFormData({ title: "", category: "" });
    } else {
      alert("Wade upset!");
    }
    setLoading(false);
  };

  return (
    <main className="flex flex-col items-center p-24">
      <h1 className="text-2xl font-bold mb-5">Personal File System</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-gray-100 p-8 rounded shadow">
        <input
          type="text"
          placeholder="File Title"
          className="p-2 border rounded text-black"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Category (e.g. PDF, Image)"
          className="p-2 border rounded text-black"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          required
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded disabled:bg-gray-400" disabled={loading}>
          {loading ? "Saving..." : "Save to Database"}
        </button>
      </form>
    </main>
  );
}