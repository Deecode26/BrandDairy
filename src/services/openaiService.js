const Groq = require("groq-sdk");
require("dotenv").config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function analyzeMentions(hackernews, news) {
  const hnTitles =
    hackernews.length > 0
      ? hackernews.map((p) => p.title).join("\n")
      : "No Hacker News posts found";

  const newsTitles =
    news.length > 0
      ? news.map((a) => a.title).join("\n")
      : "No news articles found";

  const prompt = `
You are a brand analyst.

Analyze the following mentions and return ONLY valid JSON.

Hacker News posts:
${hnTitles}

News headlines:
${newsTitles}

Return this exact structure:

{
  "complaints": ["complaint1", "complaint2", "complaint3"],
  "featureRequests": ["request1", "request2", "request3"],
  "sentiment": {
    "positive": 60,
    "negative": 25,
    "neutral": 15
  },
  "summary": "one paragraph summary"
}

Rules:
- Return ONLY JSON
- No markdown
- No backticks
- No explanations
`;

  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.1,
    });

    let text = response.choices[0].message.content;

    text = text.replace(/```json/gi, "");
    text = text.replace(/```/g, "");
    text = text.trim();

    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");

    if (start === -1 || end === -1) {
      throw new Error("No JSON found in response");
    }

    text = text.substring(start, end + 1);

    return JSON.parse(text);
  } catch (error) {
    console.error("Groq Analysis Error:", error.message);

    return {
      complaints: [
        "Could not extract complaints",
        "Not enough public data",
        "Try another brand",
      ],
      featureRequests: [
        "More data needed",
        "Try a popular brand",
        "Improve data collection",
      ],
      sentiment: {
        positive: 50,
        negative: 30,
        neutral: 20,
      },
      summary:
        "Analysis could not be completed because insufficient data was available.",
    };
  }
}

module.exports = {
  analyzeMentions,
};