require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { getRedditMentions } = require("./services/redditService");
const { getNews } = require("./services/newsService");
const { analyzeMentions } = require("./services/openaiService");
const { generateReport } = require("./services/reportService");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/analyze", async (req, res) => {
  const { brand } = req.body;

  if (!brand) {
    return res.status(400).json({ error: "Brand name is required" });
  }

  try {
    console.log(`\nAnalyzing brand: ${brand}`);

    console.log("Collecting Hacker News posts...");
    const hackernews = await getRedditMentions(brand);

    console.log("Collecting news articles...");
    const news = await getNews(brand);

    console.log("Analyzing with Groq AI...");
    const analysis = await analyzeMentions(hackernews, news);

    console.log("Generating report...");
    const report = generateReport(brand, analysis);

    console.log("✓ Done!");

    res.json({
      brand,
      hackernews: hackernews.length,
      news: news.length,
      analysis,
      report
    });

  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ error: error.message });
  }

});

app.get("/", (req, res) => {
  res.json({ message: "BrandRadar API is running!" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});