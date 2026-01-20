// components/NewsCard.tsx
import Image from "next/image";
import { Badge } from "@/components/ui/badge"; // Using shadcn badge
import { NewsArticle } from "../types/news";


export const NewsCard = ({ article }: { article: NewsArticle }) => {
  return (
    <div className="flex flex-col border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full">
      {/* Cover Image */}
      <div className="relative h-48 w-full bg-muted">
        <Image
          src={article.image_url || "/placeholder-news.jpg"}
          alt={article.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          {/* Category Badge */}
          <Badge variant="secondary" className="capitalize">
            {article.category[0] || "General"}
          </Badge>
          {/* News Channel Name */}
          <span className="text-xs font-medium text-muted-foreground">
            {article.source_name}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-lg line-clamp-2 mb-2">
          {article.title}
        </h3>

        {/* Small Description */}
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
          {article.description || "No description available for this post."}
        </p>

        <div className="mt-auto flex justify-between items-center pt-4 border-t">
          {/* Date Created */}
          <span className="text-[10px] text-muted-foreground">
            {new Date(article.pubDate).toLocaleDateString()}
          </span>
          {/* Link to source */}
          <a 
            href={article.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary text-sm font-semibold hover:underline"
          >
            Read More
          </a>
        </div>
      </div>
    </div>
  );
};