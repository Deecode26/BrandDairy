const axios = require("axios");
require("dotenv").config();

async function getNews(keyword) {
  const url = `https://newsapi.org/v2/everything?q=${keyword}&apiKey=${process.env.NEWS_API_KEY}&pageSize=100`;

  const response = await axios.get(url);

  const articles = response.data.articles.map(article => ({
    title: article.title,
    description: article.description,
    url: article.url,
    source: article.source.name,
    publishedAt: article.publishedAt
  }));

  return articles;
}

module.exports = { getNews };