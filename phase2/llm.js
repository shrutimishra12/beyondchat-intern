const OpenAI = require("openai");

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

async function rewriteArticle(original, ref1, ref2) {
    const prompt = `
Rewrite the article using the references.
Make it SEO-friendly, professional, and well structured.

Original Article:
${original}

Reference Article 1:
${ref1}

Reference Article 2:
${ref2}

Add references at the bottom.
`;

    const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
    });

    return response.choices[0].message.content;
}

module.exports = { rewriteArticle };
