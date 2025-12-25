import React from "react";

const ArticleCard = ({ article }) => {
    return (
        <div className="border rounded p-4 mb-4 shadow">
            <h2 className="text-xl font-bold">{article.title}</h2>
            <p className="text-gray-700 mt-2">{article.content.slice(0, 200)}...</p>
            <a href={article.source_url} target="_blank" rel="noreferrer" className="text-blue-500 mt-2 inline-block">
                Read Original
            </a>
            {article.reference_links && article.reference_links.length > 0 && (
                <div className="mt-2 text-sm text-gray-500">
                    References:
                    {article.reference_links.map((link, i) => (
                        <div key={i}><a href={link} target="_blank" rel="noreferrer">{link}</a></div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ArticleCard;
