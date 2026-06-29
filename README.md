# 📈 Investment Research Agent

An AI-powered investment research tool that analyzes any company and delivers a structured **Invest / Pass / Watch** verdict with full reasoning.

Built for the InsideIIM × Altuni AI Labs internship assignment.



---

## Overview

The agent takes a company name, autonomously searches the web for relevant financial and business data, and uses an LLM to reason through the findings — producing a structured investment report in seconds.

**What it researches:**
- Business model and company overview
- Recent financial performance (revenue, profit, growth)
- Latest news and developments
- Competitors and market position
- Key risks and concerns

**Output:** A verdict (INVEST / PASS / WATCH), a score out of 10, and a full breakdown across 6 research sections.

---

## How to Run

### Prerequisites
- Node.js v18+
- A Groq API key (free at console.groq.com)
- A Tavily API key (free at app.tavily.com)

### Setup

```bash
git clone https://github.com/deeepak098/investment-agent
cd investment-agent
npm install --legacy-peer-deps
```

Create a `.env.local` file in the root:

```
GROQ_API_KEY=your_groq_key
TAVILY_API_KEY=your_tavily_key
```

```bash
npm run dev
```

Open http://localhost:3000

---

## How It Works

### Architecture