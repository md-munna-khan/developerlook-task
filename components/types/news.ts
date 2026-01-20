// types/news.ts
export interface NewsArticle {
  article_id: string;
  title: string;
  link: string;
  description: string | null;
  pubDate: string;
  image_url: string | null;
  source_name: string;
  category: string[];
}

export interface NewsResponse {
  status: string;
  results: NewsArticle[];
}