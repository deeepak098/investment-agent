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

  const verdictConfig = {
    INVEST: {
      bg: "from-emerald-500 to-green-600",
      badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      emoji: "✅",
      label: "Strong Buy",
    },
    PASS: {
      bg: "from-red-500 to-rose-600",
      badge: "bg-red-500/20 text-red-300 border-red-500/30",
      emoji: "❌",
      label: "Avoid",
    },
    WATCH: {
      bg: "from-amber-500 to-orange-500",
      badge: "bg-amber-500/20 text-amber-300 border-amber-500/30",
      emoji: "👀",
      label: "Monitor Closely",
    },
  };

  const sections = report
    ? [
        { icon: "🏢", title: "Company Overview", content: report.companyOverview },
        { icon: "💰", title: "Financial Health", content: report.financialHealth },
        { icon: "🏆", title: "Market Position", content: report.marketPosition },
        { icon: "📰", title: "Recent News", content: report.recentNews },
        { icon: "⚠️", title: "Key Risks", content: report.keyRisks },
        { icon: "🧠", title: "Investment Thesis", content: report.investmentThesis },
      ]
    : [];

  const config = report ? verdictConfig[report.verdict] || verdictConfig.WATCH : null;

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Background grid */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      {/* Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/10 blur-[100px] pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 py-16">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            AI-Powered Research Agent
          </div>
          <h1 className="text-5xl font-bold mb-3 tracking-tight">
            Investment
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent"> Research</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Enter any company. Get an AI-generated invest / pass verdict in seconds.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-10">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">🔍</span>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && analyze()}
                placeholder="e.g. Zomato, Apple, Reliance..."
                className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-blue-500/50 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>
            <button
              onClick={analyze}
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 disabled:opacity-50 disabled:cursor-not-allowed px-8 py-4 rounded-2xl font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/20"
            >
              {loading ? "Analyzing..." : "Analyze →"}
            </button>
          </div>

          {/* Suggested */}
          <div className="flex gap-2 mt-3 flex-wrap">
            {["Zomato", "Apple", "Reliance", "Tesla", "Infosys"].map((s) => (
              <button
                key={s}
                onClick={() => { setCompany(s); }}
                className="text-xs text-gray-500 hover:text-gray-300 bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1 rounded-full transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-20">
            <div className="relative inline-block mb-6">
              <div className="w-16 h-16 border-2 border-blue-500/30 rounded-full animate-spin border-t-blue-500" />
              <div className="absolute inset-0 flex items-center justify-center text-2xl">📊</div>
            </div>
            <p className="text-white font-medium text-lg mb-1">Researching {company}...</p>
            <p className="text-gray-500 text-sm">Searching web · Analyzing financials · Assessing risks</p>
            <div className="flex justify-center gap-1 mt-4">
              {[0,1,2].map(i => (
                <div key={i} className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: `${i*0.15}s`}} />
              ))}
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-5 text-red-400 flex gap-3">
            <span className="text-xl">⚠️</span>
            <div>
              <p className="font-medium mb-1">Something went wrong</p>
              <p className="text-sm text-red-400/70">{error}</p>
            </div>
          </div>
        )}

        {/* Report */}
        {report && config && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Verdict Hero */}
            <div className={`relative overflow-hidden bg-gradient-to-br ${config.bg} rounded-3xl p-8 text-center shadow-2xl`}>
              <div className="absolute inset-0 bg-black/20" />
              <div className="relative">
                <div className="text-5xl mb-3">{config.emoji}</div>
                <div className="text-4xl font-bold mb-1">{report.verdict}</div>
                <div className="text-white/70 text-lg mb-4">{config.label}</div>
                <div className="inline-flex items-center gap-2 bg-black/20 rounded-full px-5 py-2">
                  <span className="text-white/60 text-sm">AI Score</span>
                  <span className="text-white font-bold text-lg">{report.score}</span>
                </div>
              </div>
            </div>

            {/* Company name tag */}
            <div className="flex items-center gap-3 px-1">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-gray-500 text-sm">Analysis for <span className="text-white font-medium">{company}</span></span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* Sections */}
            {sections.map((section) => (
              <div
                key={section.title}
                className="bg-white/[0.03] hover:bg-white/[0.05] border border-white/10 rounded-2xl p-6 transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">{section.icon}</span>
                  <h2 className="font-semibold text-white">{section.title}</h2>
                </div>
                <p className="text-gray-400 leading-relaxed whitespace-pre-wrap text-sm">{section.content}</p>
              </div>
            ))}

            {/* Footer */}
            <div className="text-center text-gray-600 text-xs pt-4">
              Powered by Groq · Llama 3.3 70b · Tavily Search
            </div>

          </div>
        )}

      </div>
    </main>
  );
}