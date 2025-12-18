import { ArrowLeft, Star, Bookmark, ExternalLink, ThumbsUp, ThumbsDown } from "lucide-react";
import { Tool, getToolById, getRelatedTools } from "../../data/tools";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { ToolCard } from "./tool-card";
import { useState } from "react";

interface ToolDetailPageProps {
  toolId: string;
  onBack: () => void;
  onNavigateToTool: (toolId: string) => void;
}

export function ToolDetailPage({ toolId, onBack, onNavigateToTool }: ToolDetailPageProps) {
  const tool = getToolById(toolId);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [currentScreenshot, setCurrentScreenshot] = useState(0);

  if (!tool) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="mb-4 text-[24px] leading-[32px]">Tool not found</h2>
          <Button onClick={onBack}>Go Back</Button>
        </div>
      </div>
    );
  }

  const relatedTools = getRelatedTools(toolId, tool.category);

  const handleVisitWebsite = () => {
    window.open(tool.website, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Back Button */}
      <div className="border-b bg-card sticky top-0 z-10">
        <div className="max-w-[1280px] mx-auto px-6 py-4">
          <Button variant="ghost" onClick={onBack} className="hover:bg-accent/10">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Catalog
          </Button>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Section */}
            <div>
              <div className="flex items-start gap-6 mb-6">
                <img
                  src={tool.logo}
                  alt={`${tool.name} logo`}
                  className="w-20 h-20 rounded-[12px] object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <h1 className="text-[32px] leading-[40px] font-semibold mb-2">
                    {tool.name}
                  </h1>
                  <p className="text-muted-foreground text-[16px] leading-[24px] mb-4">
                    {tool.shortDescription}
                  </p>
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${
                              i < Math.floor(tool.rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-muted-foreground/30'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-semibold">{tool.rating}</span>
                      <span className="text-muted-foreground text-[14px]">
                        ({tool.reviewCount.toLocaleString()} reviews)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Primary Actions */}
              <div className="flex gap-3">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground flex-1 sm:flex-initial"
                  onClick={handleVisitWebsite}
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Visit Website
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setIsBookmarked(!isBookmarked)}
                >
                  <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                </Button>
              </div>
            </div>

            {/* Screenshots */}
            {tool.screenshots.length > 0 && (
              <Card className="p-0 overflow-hidden">
                <div className="aspect-video bg-muted">
                  <img
                    src={tool.screenshots[currentScreenshot]}
                    alt={`${tool.name} screenshot ${currentScreenshot + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                {tool.screenshots.length > 1 && (
                  <div className="flex gap-2 p-4 overflow-x-auto">
                    {tool.screenshots.map((screenshot, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentScreenshot(index)}
                        className={`flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                          currentScreenshot === index
                            ? 'border-accent'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={screenshot}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </Card>
            )}

            {/* Overview */}
            <div>
              <h2 className="text-[24px] leading-[32px] font-semibold mb-4">
                Overview
              </h2>
              <p className="text-[16px] leading-[24px] text-foreground">
                {tool.fullDescription}
              </p>
            </div>

            {/* Key Features */}
            <div>
              <h2 className="text-[24px] leading-[32px] font-semibold mb-4">
                Key Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tool.features.map((feature, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <p className="text-[14px] leading-[20px]">{feature}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Pros & Cons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h2 className="text-[24px] leading-[32px] font-semibold mb-4">
                  Pros
                </h2>
                <Card className="p-6">
                  <div className="space-y-3">
                    {tool.pros.map((pro, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <ThumbsUp className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <p className="text-[14px] leading-[20px]">{pro}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
              <div>
                <h2 className="text-[24px] leading-[32px] font-semibold mb-4">
                  Cons
                </h2>
                <Card className="p-6">
                  <div className="space-y-3">
                    {tool.cons.map((con, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <ThumbsDown className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                        <p className="text-[14px] leading-[20px]">{con}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>

            {/* Related Tools */}
            {relatedTools.length > 0 && (
              <div>
                <h2 className="text-[24px] leading-[32px] font-semibold mb-4">
                  Related Tools
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {relatedTools.map((relatedTool) => (
                    <ToolCard
                      key={relatedTool.id}
                      tool={relatedTool}
                      onViewTool={onNavigateToTool}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24 space-y-6">
              {/* Quick Facts */}
              <div>
                <h3 className="text-[20px] leading-[28px] font-medium mb-4">
                  Quick Facts
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-[12px] text-muted-foreground mb-1">
                      Category
                    </div>
                    <Badge variant="secondary" className="rounded-[8px]">
                      {tool.category}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-[12px] text-muted-foreground mb-1">
                      Pricing
                    </div>
                    <Badge
                      variant={tool.pricing === "Free" ? "default" : "outline"}
                      className="rounded-[8px]"
                    >
                      {tool.pricing}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-[12px] text-muted-foreground mb-1">
                      Website
                    </div>
                    <a
                      href={tool.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline text-[14px] break-all"
                    >
                      {tool.website.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                  <div>
                    <div className="text-[12px] text-muted-foreground mb-1">
                      Last Updated
                    </div>
                    <div className="text-[14px]">
                      {new Date(tool.lastUpdated).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div>
                <h3 className="text-[20px] leading-[28px] font-medium mb-3">
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {tool.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="rounded-[8px] text-[12px]">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <Button
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                onClick={handleVisitWebsite}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Visit Website
              </Button>
            </Card>
          </div>
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-card border-t shadow-lg">
        <Button
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
          size="lg"
          onClick={handleVisitWebsite}
        >
          <ExternalLink className="h-4 w-4 mr-2" />
          Visit Website
        </Button>
      </div>
    </div>
  );
}
