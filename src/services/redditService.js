const axios = require("axios");

async function getRedditMentions(keyword) {

  const searchUrl = `http://hn.algolia.com/api/v1/search?query=${keyword}&tags=story&hitsPerPage=25`;

  const response = await axios.get(searchUrl);

  const posts = response.data.hits.map(post => ({
    title: post.title,
    text: post.story_text || "",
    url: post.url,
    score: post.points,
    subreddit: "HackerNews"
  }));

  return posts;
}

module.exports = { getRedditMentions };