import { useState, useEffect } from "react";
import { Header } from "./components/header";
import { CatalogPage } from "./components/catalog-page";
import { ToolDetailPage } from "./components/tool-detail-page";

type Page = 
  | { type: 'catalog' }
  | { type: 'tool-detail'; toolId: string };

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>({ type: 'catalog' });

  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (savedTheme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        document.documentElement.classList.add('dark');
      }
    }
  }, []);

  const handleNavigateToTool = (toolId: string) => {
    setCurrentPage({ type: 'tool-detail', toolId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCatalog = () => {
    setCurrentPage({ type: 'catalog' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {currentPage.type === 'catalog' ? (
        <CatalogPage onNavigateToTool={handleNavigateToTool} />
      ) : (
        <ToolDetailPage
          toolId={currentPage.toolId}
          onBack={handleBackToCatalog}
          onNavigateToTool={handleNavigateToTool}
        />
      )}
    </div>
  );
}
