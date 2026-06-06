const fs = require("fs");
const path = require("path");

function generateReport(keyword, analysis) {

  const date = new Date().toLocaleDateString();

  const report = `
# Brand Report — ${keyword}
Generated on: ${date}

---

## Summary
${analysis.summary}

---

## Sentiment
- Positive: ${analysis.sentiment.positive}%
- Negative: ${analysis.sentiment.negative}%
- Neutral:  ${analysis.sentiment.neutral}%

---

## Top Complaints
${analysis.complaints.map((c, i) => `${i + 1}. ${c}`).join("\n")}

---

## Feature Requests
${analysis.featureRequests.map((f, i) => `${i + 1}. ${f}`).join("\n")}
`;

  const outputDir = path.join(__dirname, "../../output");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }

  const fileName = `${keyword.toLowerCase()}-report.md`;
  const filePath = path.join(outputDir, fileName);
  fs.writeFileSync(filePath, report);

  console.log(`✓ Report saved to output/${fileName}`);

  return report;
}

module.exports = { generateReport };