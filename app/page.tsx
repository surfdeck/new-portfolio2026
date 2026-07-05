"use client";
import { useState } from "react";
import ReactMarkdown from 'react-markdown';

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    setResult("");
    
    const response = await fetch("http://127.0.0.1:5328/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const reader = response.body!.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      setResult((prev) => prev + decoder.decode(value, { stream: true }));
    }
    setIsLoading(false);
  };

  return (
    <main className="min-h-screen bg-slate-950 p-10 text-slate-100">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl font-extrabold text-indigo-400">AI Nexus</h1>
        <textarea 
          className="w-full bg-slate-900 border border-slate-700 p-4 rounded-xl focus:ring-2 focus:ring-indigo-500"
          rows={4}
          onChange={(e) => setPrompt(e.target.value)} 
          placeholder="Ask a multi-part question..."
          value={prompt}
        />
        <button 
          onClick={handleGenerate} 
          className="bg-indigo-600 px-6 py-3 rounded-lg font-bold hover:bg-indigo-500 transition-all"
        >
          {isLoading ? "Thinking..." : "Generate Analysis"}
        </button>
        <div className="mt-4 p-6 bg-slate-900 border border-slate-800 rounded-xl prose prose-invert max-w-none">
          <ReactMarkdown>{result || "Response will appear here..."}</ReactMarkdown>
        </div>
      </div>
    </main>
  );
}