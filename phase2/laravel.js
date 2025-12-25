const axios = require("axios");

async function getLatestArticle() {
    const res = await axios.get(
        `${process.env.LARAVEL_API}/articles`
    );

    if (!res.data || res.data.length === 0) {
        console.log("❌ No articles found in Laravel");
        return null;
    }

    return res.data[0];
}

module.exports = { getLatestArticle };
