"use client";

import { useState } from "react";

export default function Home() {
  const [bandName, setBandName] = useState("");
  const [bandHistory, setBandHistory] = useState("");
  const [genres, setGenres] = useState("");
  const [bandMembers, setBandMembers] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bandName, bandHistory, genres, bandMembers }),
      });
      const data = await res.json();
      setResult(data.result || data.error);
    } catch {
      setResult("Error generating response.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-xl space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-[hsl(60,70%,55%)]">Band Press Kit</h1>
            <p className="text-gray-400">Generate professional press kits with AI</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 space-y-4 border border-gray-700">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Band Name</label>
              <input
                type="text"
                value={bandName}
                onChange={(e) => setBandName(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[hsl(60,70%,55%)]"
                placeholder="The Midnight"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Band History</label>
              <textarea
                value={bandHistory}
                onChange={(e) => setBandHistory(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[hsl(60,70%,55%)] min-h-[80px]"
                placeholder="When did the band form? Key milestones..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Genres</label>
              <input
                type="text"
                value={genres}
                onChange={(e) => setGenres(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[hsl(60,70%,55%)]"
                placeholder="Synthwave, Dream Pop, Electronic"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Band Members</label>
              <textarea
                value={bandMembers}
                onChange={(e) => setBandMembers(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[hsl(60,70%,55%)] min-h-[80px]"
                placeholder="List band members and their roles..."
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[hsl(60,70%,55%)] hover:bg-[hsl(60,70%,48%)] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
            >
              {loading ? "Generating..." : "Generate Press Kit"}
            </button>
          </form>

          {result && (
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h2 className="text-lg font-semibold text-[hsl(60,70%,55%)] mb-3">Press Kit</h2>
              <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono">{result}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
