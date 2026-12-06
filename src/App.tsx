import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CategoryPage from "./pages/CategoryPage";
import ArticlePage from "./pages/ArticlePage";
import NotFound from "./pages/NotFound";
import SimulatorPage from "./pages/SimulatorPage";
import LearnPage from "./pages/LearnPage";
import PathPage from "./pages/PathPage";
import ChallengePage from "./pages/ChallengePage";
import TeachPage from "./pages/TeachPage";
import KitPage from "./pages/KitPage";
import { LockCheck } from "./components/LockCheck";
import { LanguageProvider } from "./i18n/LanguageContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <LockCheck>
        <HashRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/category/:categorySlug" element={<CategoryPage />} />
            <Route path="/article/:slug" element={<ArticlePage />} />
            <Route path="/simulator" element={<SimulatorPage />} />
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/learn/:pathId" element={<PathPage />} />
            <Route path="/challenge" element={<ChallengePage />} />
            <Route path="/teach" element={<TeachPage />} />
            <Route path="/teach/:pathId" element={<KitPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </HashRouter>
      </LockCheck>
    </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
