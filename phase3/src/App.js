import React from "react";
import ArticleList from "./components/ArticleList";

function App() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">BeyondChats Articles</h1>
      <ArticleList />
    </div>
  );
}

export default App;
