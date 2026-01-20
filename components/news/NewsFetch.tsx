// app/page.tsx
"use client";
import { useState, useEffect } from "react";
import { NewsArticle, NewsResponse } from "../types/news";
import { NewsCard } from "./NewsCard";


const COUNTRIES = [
  { name: "United States", code: "us" },
  { name: "Bangladesh", code: "bd" },
  { name: "United Kingdom", code: "gb" },
  { name: "India", code: "in" }
];

export default function NewsFetch() {
  const [selectedCountry, setSelectedCountry] = useState("us");
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getHeadlines() {
      setLoading(true);
      const API_KEY = "pub_97dc6eb08e544206982029bbbeac5f9b";
      try {
        const res = await fetch(
          `https://newsdata.io/api/1/latest?apikey=${API_KEY}&country=${selectedCountry}`
        );
        const data: NewsResponse = await res.json();
        setNews(data.results || []);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    }
    getHeadlines();
  }, [selectedCountry]);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold tracking-tighter">Daily Headlines</h1>
        
        {/* Country Select Dropdown */}
        <select 
          className="border p-2 rounded-md bg-white dark:bg-zinc-950"
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
        >
          {COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>{c.name}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-80 bg-muted animate-pulse rounded-lg" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item) => (
            <NewsCard key={item.article_id} article={item} />
          ))}
        </div>
      )}
    </div>
  );
}