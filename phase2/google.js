const { getJson } = require("serpapi");

async function googleSearch(query) {
    return new Promise((resolve, reject) => {
        getJson(
            {
                q: query,
                engine: "google",
                api_key: process.env.SERP_API_KEY,
                num: 5,
            },
            (json) => {
                if (!json.organic_results) {
                    reject("No Google results");
                }

                const links = json.organic_results
                    .filter(r => r.link && !r.link.includes("beyondchats.com"))
                    .slice(0, 2);

                resolve(links);
            }
        );
    });
}

module.exports = { googleSearch };
