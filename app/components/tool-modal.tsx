import { X, Star, ExternalLink, ArrowRight } from "lucide-react";
import { Tool } from "../../data/tools";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useState } from "react";

interface ToolModalProps {
  tool: Tool | null;
  isOpen: boolean;
  onClose: () => void;
  onViewFullPage: (toolId: string) => void;
}

export function ToolModal({ tool, isOpen, onClose, onViewFullPage }: ToolModalProps) {
  const [currentScreenshot, setCurrentScreenshot] = useState(0);

  if (!tool) return null;

  const handleVisitWebsite = () => {
    window.open(tool.website, '_blank', 'noopener,noreferrer');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[720px] max-h-[90vh] overflow-y-auto rounded-[12px]">
        {/* Header */}
        <DialogHeader className="sticky top-0 bg-card z-10 pb-4 border-b">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <img
                src={tool.logo}
                alt={`${tool.name} logo`}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div>
                <DialogTitle className="text-[24px] leading-[32px] mb-1">
                  {tool.name}
                </DialogTitle>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-[14px]">{tool.rating}</span>
                    <span className="text-[14px] text-muted-foreground">
                      ({tool.reviewCount.toLocaleString()} reviews)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogHeader>

        {/* Body */}
        <div className="pt-4 space-y-6">
          {/* Screenshots Carousel */}
          {tool.screenshots.length > 0 && (
            <div className="space-y-3">
              <div className="aspect-video rounded-[12px] overflow-hidden bg-muted">
                <img
                  src={tool.screenshots[currentScreenshot]}
                  alt={`${tool.name} screenshot ${currentScreenshot + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              {tool.screenshots.length > 1 && (
                <div className="flex gap-2 justify-center">
                  {tool.screenshots.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentScreenshot(index)}
                      className={`h-2 rounded-full transition-all ${
                        currentScreenshot === index
                          ? 'w-8 bg-accent'
                          : 'w-2 bg-muted-foreground/30'
                      }`}
                      aria-label={`Go to screenshot ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Overview */}
          <div>
            <h3 className="mb-2 text-[20px] leading-[28px]">Overview</h3>
            <p className="text-muted-foreground text-[14px] leading-[20px]">
              {tool.fullDescription}
            </p>
          </div>

          {/* Key Features */}
          <div>
            <h3 className="mb-3 text-[20px] leading-[28px]">Key Features</h3>
            <ul className="space-y-2">
              {tool.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span className="text-[14px] leading-[20px]">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div>
            <h3 className="mb-3 text-[20px] leading-[28px]">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {tool.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="rounded-[8px] text-[12px]">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Meta Info */}
          <div className="flex gap-4 pt-2">
            <div>
              <div className="text-[12px] text-muted-foreground mb-1">Category</div>
              <Badge variant="outline" className="rounded-[8px] text-[12px]">
                {tool.category}
              </Badge>
            </div>
            <div>
              <div className="text-[12px] text-muted-foreground mb-1">Pricing</div>
              <Badge variant="outline" className="rounded-[8px] text-[12px]">
                {tool.pricing}
              </Badge>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-card pt-4 mt-6 border-t flex gap-3">
          <Button
            className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
            onClick={handleVisitWebsite}
          >
            <ExternalLink className="h-4 w-4 mr-2" />
            Visit Website
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => {
              onViewFullPage(tool.id);
              onClose();
            }}
          >
            Full Details
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
