import { useState, useMemo } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { mockTools, Tool } from "../../data/tools";
import { ToolCard } from "./tool-card";
import { FiltersSidebar, FilterState } from "./filters-sidebar";
import { ToolModal } from "./tool-modal";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";
import { Sheet, SheetContent } from "./ui/sheet";

interface CatalogPageProps {
  onNavigateToTool: (toolId: string) => void;
}

export function CatalogPage({ onNavigateToTool }: CatalogPageProps) {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    categories: [],
    pricing: [],
    minRating: 0,
    tags: []
  });
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [isLoading] = useState(false);

  // Filter tools based on active filters
  const filteredTools = useMemo(() => {
    return mockTools.filter((tool) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          tool.name.toLowerCase().includes(searchLower) ||
          tool.shortDescription.toLowerCase().includes(searchLower) ||
          tool.tags.some(tag => tag.toLowerCase().includes(searchLower));
        if (!matchesSearch) return false;
      }

      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(tool.category)) {
        return false;
      }

      // Pricing filter
      if (filters.pricing.length > 0 && !filters.pricing.includes(tool.pricing)) {
        return false;
      }

      // Rating filter
      if (tool.rating < filters.minRating) {
        return false;
      }

      // Tags filter
      if (filters.tags.length > 0) {
        const hasMatchingTag = filters.tags.some(filterTag =>
          tool.tags.includes(filterTag)
        );
        if (!hasMatchingTag) return false;
      }

      return true;
    });
  }, [filters]);

  const handleViewTool = (toolId: string) => {
    const tool = mockTools.find(t => t.id === toolId);
    if (tool) {
      setSelectedTool(tool);
      setIsModalOpen(true);
    }
  };

  const handleRemoveFilter = (type: keyof FilterState, value: string) => {
    if (type === 'categories') {
      setFilters(prev => ({
        ...prev,
        categories: prev.categories.filter(c => c !== value)
      }));
    } else if (type === 'pricing') {
      setFilters(prev => ({
        ...prev,
        pricing: prev.pricing.filter(p => p !== value)
      }));
    } else if (type === 'tags') {
      setFilters(prev => ({
        ...prev,
        tags: prev.tags.filter(t => t !== value)
      }));
    }
  };

  const activeFilterChips = [
    ...filters.categories.map(c => ({ type: 'categories' as const, value: c, label: c })),
    ...filters.pricing.map(p => ({ type: 'pricing' as const, value: p, label: p })),
    ...filters.tags.map(t => ({ type: 'tags' as const, value: t, label: t })),
  ];

  if (filters.minRating > 0) {
    activeFilterChips.push({
      type: 'minRating' as const,
      value: 'rating',
      label: `Rating ${filters.minRating}+`
    });
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="max-w-[1280px] mx-auto px-6 py-8">
          <h1 className="text-[32px] leading-[40px] font-semibold mb-2">
            AI Tools Catalog
          </h1>
          <p className="text-muted-foreground text-[16px] leading-[24px]">
            Discover the best AI tools for your workflow
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 py-6">
        <div className="flex gap-6">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-[280px] flex-shrink-0">
            <FiltersSidebar filters={filters} onFiltersChange={setFilters} />
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Mobile Filter Button & Active Filters */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <Button
                  variant="outline"
                  className="lg:hidden rounded-[10px]"
                  onClick={() => setIsMobileFiltersOpen(true)}
                >
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filters
                  {activeFilterChips.length > 0 && (
                    <Badge variant="default" className="ml-2 rounded-full h-5 w-5 p-0 flex items-center justify-center text-[10px]">
                      {activeFilterChips.length}
                    </Badge>
                  )}
                </Button>
              </div>

              {/* Active Filter Chips */}
              {activeFilterChips.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {activeFilterChips.map((chip) => (
                    <Badge
                      key={`${chip.type}-${chip.value}`}
                      variant="secondary"
                      className="rounded-[8px] text-[12px] pr-1 gap-1"
                    >
                      {chip.label}
                      <button
                        onClick={() => {
                          if (chip.type === 'minRating') {
                            setFilters(prev => ({ ...prev, minRating: 0 }));
                          } else {
                            handleRemoveFilter(chip.type, chip.value);
                          }
                        }}
                        className="ml-1 hover:bg-background/50 rounded-full p-0.5"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Results Count */}
            <div className="mb-4 text-[14px] text-muted-foreground">
              {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'} found
            </div>

            {/* Tools Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="border rounded-[12px] p-6">
                    <div className="flex items-start justify-between mb-4">
                      <Skeleton className="h-12 w-12 rounded-lg" />
                      <Skeleton className="h-8 w-8 rounded" />
                    </div>
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-5/6 mb-4" />
                    <div className="flex gap-2 mb-4">
                      <Skeleton className="h-6 w-20" />
                      <Skeleton className="h-6 w-16" />
                    </div>
                    <Skeleton className="h-10 w-full" />
                  </div>
                ))}
              </div>
            ) : filteredTools.length === 0 ? (
              <div className="text-center py-16">
                <div className="mb-4 text-[48px]">🔍</div>
                <h3 className="mb-2 text-[20px] leading-[28px]">
                  No tools found
                </h3>
                <p className="text-muted-foreground text-[14px] leading-[20px] mb-6">
                  Try adjusting your filters or search term
                </p>
                <Button
                  variant="outline"
                  onClick={() => setFilters({
                    search: "",
                    categories: [],
                    pricing: [],
                    minRating: 0,
                    tags: []
                  })}
                >
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} onViewTool={handleViewTool} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Sheet */}
      <Sheet open={isMobileFiltersOpen} onOpenChange={setIsMobileFiltersOpen}>
        <SheetContent side="left" className="w-[320px] sm:w-[400px] p-6">
          <FiltersSidebar
            filters={filters}
            onFiltersChange={setFilters}
            isMobile
            onClose={() => setIsMobileFiltersOpen(false)}
          />
        </SheetContent>
      </Sheet>

      {/* Tool Quick View Modal */}
      <ToolModal
        tool={selectedTool}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onViewFullPage={onNavigateToTool}
      />
    </div>
  );
}
