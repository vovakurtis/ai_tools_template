import { Search, X } from "lucide-react";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";
import { Badge } from "./ui/badge";
import { categories } from "../../data/tools";

export interface FilterState {
  search: string;
  categories: string[];
  pricing: string[];
  minRating: number;
  tags: string[];
}

interface FiltersSidebarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  isMobile?: boolean;
  onClose?: () => void;
}

const availableTags = [
  "Writing", "AI Art", "Coding", "Productivity", "Research", 
  "Marketing", "Design", "Video", "Audio", "Content Creation"
];

const pricingOptions = ["Free", "Freemium", "Paid"];

export function FiltersSidebar({ filters, onFiltersChange, isMobile, onClose }: FiltersSidebarProps) {
  const handleSearchChange = (value: string) => {
    onFiltersChange({ ...filters, search: value });
  };

  const handleCategoryToggle = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    onFiltersChange({ ...filters, categories: newCategories });
  };

  const handlePricingToggle = (pricing: string) => {
    const newPricing = filters.pricing.includes(pricing)
      ? filters.pricing.filter(p => p !== pricing)
      : [...filters.pricing, pricing];
    onFiltersChange({ ...filters, pricing: newPricing });
  };

  const handleTagToggle = (tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter(t => t !== tag)
      : [...filters.tags, tag];
    onFiltersChange({ ...filters, tags: newTags });
  };

  const handleRatingChange = (value: number[]) => {
    onFiltersChange({ ...filters, minRating: value[0] });
  };

  const handleResetFilters = () => {
    onFiltersChange({
      search: "",
      categories: [],
      pricing: [],
      minRating: 0,
      tags: []
    });
  };

  const hasActiveFilters = 
    filters.search || 
    filters.categories.length > 0 || 
    filters.pricing.length > 0 || 
    filters.minRating > 0 || 
    filters.tags.length > 0;

  return (
    <div className={`${isMobile ? 'h-full' : 'sticky top-6'}`}>
      {/* Mobile Header */}
      {isMobile && (
        <div className="flex items-center justify-between mb-6 pb-4 border-b">
          <h2>Filters</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>
      )}

      {/* Search */}
      <div className="mb-6">
        <Label className="mb-2 block text-[14px]">Search</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search tools..."
            value={filters.search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10 rounded-[10px] border-border bg-card"
          />
        </div>
      </div>

      {/* Category */}
      <div className="mb-6">
        <Label className="mb-3 block text-[14px]">Category</Label>
        <div className="space-y-3">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={filters.categories.includes(category)}
                onCheckedChange={() => handleCategoryToggle(category)}
              />
              <Label
                htmlFor={`category-${category}`}
                className="cursor-pointer text-[14px] font-normal"
              >
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="mb-6">
        <Label className="mb-3 block text-[14px]">Pricing</Label>
        <div className="space-y-3">
          {pricingOptions.map((pricing) => (
            <div key={pricing} className="flex items-center space-x-2">
              <Checkbox
                id={`pricing-${pricing}`}
                checked={filters.pricing.includes(pricing)}
                onCheckedChange={() => handlePricingToggle(pricing)}
              />
              <Label
                htmlFor={`pricing-${pricing}`}
                className="cursor-pointer text-[14px] font-normal"
              >
                {pricing}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="mb-6">
        <Label className="mb-3 block text-[14px]">
          Minimum Rating: {filters.minRating.toFixed(1)}
        </Label>
        <Slider
          value={[filters.minRating]}
          onValueChange={handleRatingChange}
          max={5}
          step={0.5}
          className="w-full"
        />
      </div>

      {/* Tags */}
      <div className="mb-6">
        <Label className="mb-3 block text-[14px]">Tags</Label>
        <div className="flex flex-wrap gap-2">
          {availableTags.map((tag) => (
            <Badge
              key={tag}
              variant={filters.tags.includes(tag) ? "default" : "outline"}
              className="cursor-pointer rounded-[8px] text-[12px] hover:bg-accent hover:text-accent-foreground transition-colors"
              onClick={() => handleTagToggle(tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Reset Filters */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          className="w-full rounded-[10px]"
          onClick={handleResetFilters}
        >
          Reset Filters
        </Button>
      )}
    </div>
  );
}
