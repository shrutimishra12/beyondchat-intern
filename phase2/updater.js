const axios = require("axios");

async function updateArticle(id, content, references) {
    await axios.put(
        `${process.env.LARAVEL_API}/articles/${id}`,
        {
            content,
            is_updated: true,
            reference_links: references,
        }
    );
}

module.exports = { updateArticle };
