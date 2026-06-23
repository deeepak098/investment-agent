"use client";
import { useState } from "react";

export default function Home() {
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState(null);

  const analyze = async () => {
    if (!company.trim()) return;
    setLoading(true);
    setError(null);
    setReport(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setReport(data.report);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const verdictColor = {
    INVEST: "bg-green-500",
    PASS: "bg-red-500",
    WATCH: "bg-yellow-500",
  };

  const verdictEmoji = {
    INVEST: "✅",
    PASS: "❌",
    WATCH: "👀",
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10 mt-8">
          <h1 className="text-4xl font-bold mb-2">📈 Investment Research Agent</h1>
          <p className="text-gray-400">AI-powered invest / pass decisions on any company</p>
        </div>

        {/* Search Box */}
        <div className="flex gap-3 mb-8">
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && analyze()}
            placeholder="Enter company name (e.g. Zomato, Apple, Reliance...)"
            className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={analyze}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900 disabled:cursor-not-allowed px-6 py-3 rounded-xl font-semibold transition-colors"
          >
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4 animate-bounce">🔍</div>
            <p className="text-gray-400 text-lg">Agent is researching {company}...</p>
            <p className="text-gray-600 text-sm mt-2">Searching the web, analyzing financials, assessing risks...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-900/40 border border-red-700 rounded-xl p-4 text-red-300">
            ⚠️ {error}
          </div>
        )}

        {/* Report */}
        {report && (
          <div className="space-y-4">

            {/* Verdict Card */}
            <div className={`${verdictColor[report.verdict]} rounded-2xl p-6 text-center`}>
              <div className="text-6xl mb-2">{verdictEmoji[report.verdict]}</div>
              <div className="text-3xl font-bold">{report.verdict}</div>
              <div className="text-lg opacity-90 mt-1">Score: {report.score}</div>
            </div>

            {/* Report Sections */}
            {[
              { title: "🏢 Company Overview", content: report.companyOverview },
              { title: "💰 Financial Health", content: report.financialHealth },
              { title: "🏆 Market Position", content: report.marketPosition },
              { title: "📰 Recent News", content: report.recentNews },
              { title: "⚠️ Key Risks", content: report.keyRisks },
              { title: "🧠 Investment Thesis", content: report.investmentThesis },
            ].map((section) => (
              <div key={section.title} className="bg-gray-800 rounded-xl p-5 border border-gray-700">
                <h2 className="font-bold text-lg mb-2">{section.title}</h2>
                <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{section.content}</p>
              </div>
            ))}

          </div>
        )}

      </div>
    </main>
  );
}