const axios = require("axios");
const cheerio = require("cheerio");

async function scrapeArticle(url) {
    const { data } = await axios.get(url, {
        timeout: 10000,
    });

    const $ = cheerio.load(data);
    let content = "";

    $("p").each((_, el) => {
        const text = $(el).text().trim();
        if (text.length > 50) {
            content += text + "\n";
        }
    });

    return content.slice(0, 6000); // token safe
}

module.exports = { scrapeArticle };
