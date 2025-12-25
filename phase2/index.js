require("dotenv").config();

const { getLatestArticle } = require("./laravel");
const { googleSearch } = require("./google");
const { scrapeArticle } = require("./scraper");
const { rewriteArticle } = require("./llm");
const { updateArticle } = require("./updater");

(async () => {
    console.log("🚀 Phase 2 started");

    const article = await getLatestArticle();
    if (!article) return;

    console.log("📄 Article:", article.title);

    const results = await googleSearch(article.title);
    if (results.length < 2) {
        console.log("❌ Not enough Google results");
        return;
    }

    console.log("🔗 Google links fetched");

    const ref1 = await scrapeArticle(results[0].link);
    const ref2 = await scrapeArticle(results[1].link);

    console.log("🧠 Rewriting with LLM...");
    const updatedContent = await rewriteArticle(
        article.content,
        ref1,
        ref2
    );

    await updateArticle(
        article.id,
        updatedContent,
        [results[0].link, results[1].link]
    );

    console.log("✅ Article updated successfully");
})();
