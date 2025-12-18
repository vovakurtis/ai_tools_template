import { Star, Bookmark } from "lucide-react";
import { Tool } from "../../data/tools";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { useState } from "react";

interface ToolCardProps {
  tool: Tool;
  onViewTool: (toolId: string) => void;
}

export function ToolCard({ tool, onViewTool }: ToolCardProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
  };

  return (
    <Card 
      className="group p-6 hover:shadow-lg transition-all duration-[120ms] ease-out cursor-pointer border-border"
      onClick={() => onViewTool(tool.id)}
    >
      {/* Logo & Bookmark */}
      <div className="flex items-start justify-between mb-4">
        <img 
          src={tool.logo} 
          alt={`${tool.name} logo`}
          className="w-12 h-12 rounded-lg object-cover"
        />
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity duration-[120ms]"
          onClick={handleBookmark}
        >
          <Bookmark 
            className={`h-4 w-4 ${isBookmarked ? 'fill-current text-accent' : ''}`}
          />
        </Button>
      </div>

      {/* Tool Name */}
      <h3 className="mb-2 line-clamp-2 min-h-[56px]">
        {tool.name}
      </h3>

      {/* Description */}
      <p className="text-muted-foreground mb-4 line-clamp-2 min-h-[40px] text-[14px] leading-[20px]">
        {tool.shortDescription}
      </p>

      {/* Meta Row */}
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <Badge variant="secondary" className="rounded-lg text-[12px] font-medium">
          {tool.category}
        </Badge>
        <Badge 
          variant={tool.pricing === "Free" ? "default" : "outline"}
          className="rounded-lg text-[12px] font-medium"
        >
          {tool.pricing}
        </Badge>
        <div className="flex items-center gap-1 text-[12px] text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
          <span className="font-medium text-foreground">{tool.rating}</span>
          <span>({tool.reviewCount.toLocaleString()})</span>
        </div>
      </div>

      {/* CTA */}
      <Button 
        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
        onClick={(e) => {
          e.stopPropagation();
          onViewTool(tool.id);
        }}
      >
        View Tool
      </Button>
    </Card>
  );
}
