import { ChatGroq } from "@langchain/groq";
import { tavily } from "@tavily/core";

export async function POST(request) {
  try {
    const { company } = await request.json();
    if (!company) {
      return Response.json({ error: "Company name required" }, { status: 400 });
    }

    // Step 1: Search the web with Tavily
    const tavilyClient = tavily({ apiKey: process.env.TAVILY_API_KEY });

    const searches = await Promise.all([
      tavilyClient.search(`${company} company business model overview 2024 2025`),
      tavilyClient.search(`${company} financial results revenue profit growth`),
      tavilyClient.search(`${company} latest news 2025`),
      tavilyClient.search(`${company} competitors market share risks`),
    ]);

    const searchContext = searches
      .flatMap((s) => s.results)
      .slice(0, 12)
      .map((r) => `SOURCE: ${r.title}\n${r.content}`)
      .join("\n\n---\n\n");

    // Step 2: Build the prompt
    const prompt = `You are an expert investment research analyst. Based on the following web research about "${company}", produce a structured investment report.

RESEARCH DATA:
${searchContext}

Based on this research, provide your analysis in this EXACT format (keep the labels exactly as shown):

VERDICT: [INVEST or PASS or WATCH]

SCORE: [X/10]

COMPANY_OVERVIEW:
[2-3 sentences about what the company does]

FINANCIAL_HEALTH:
[Key financial metrics and performance trends]

MARKET_POSITION:
[Competitive position and market share]

RECENT_NEWS:
[Important recent developments in 2-3 bullet points]

KEY_RISKS:
[Main risks in 2-3 bullet points]

INVESTMENT_THESIS:
[3-4 sentences explaining your verdict and reasoning]

Be specific and data-driven. Use the research provided above.`;

    // Step 3: Send to Groq (Llama 3.3 70b)
    const model = new ChatGroq({
      model: "llama-3.3-70b-versatile",
      apiKey: process.env.GROQ_API_KEY,
      temperature: 0.3,
    });

    const response = await model.invoke(prompt);
    console.log("Used model: groq/llama-3.3-70b");

    const rawContent = response.content;
    console.log("RAW OUTPUT:", rawContent);

    const parsed = parseReport(rawContent);
    return Response.json({ success: true, report: parsed, raw: rawContent });

  } catch (error) {
    console.error("Agent error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

function parseReport(text) {
  const extract = (key) => {
    const regex = new RegExp(`${key}:\\s*([\\s\\S]*?)(?=\\n[A-Z_]{3,}:|$)`);
    const match = text.match(regex);
    return match ? match[1].trim() : "Not available";
  };

  const verdictMatch = text.match(/VERDICT:\s*(INVEST|PASS|WATCH)/i);
  const scoreMatch = text.match(/SCORE:\s*(\d+(?:\.\d+)?(?:\/10)?)/i);

  return {
    verdict: verdictMatch ? verdictMatch[1].toUpperCase() : "WATCH",
    score: scoreMatch ? scoreMatch[1] : "N/A",
    companyOverview: extract("COMPANY_OVERVIEW"),
    financialHealth: extract("FINANCIAL_HEALTH"),
    marketPosition: extract("MARKET_POSITION"),
    recentNews: extract("RECENT_NEWS"),
    keyRisks: extract("KEY_RISKS"),
    investmentThesis: extract("INVESTMENT_THESIS"),
  };
}