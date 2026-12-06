import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Placeholder from "./pages/Placeholder";
import HerStory from "./pages/HerStory";
import ChapterThree from "./pages/ChapterThree";
import Stories from "./pages/Stories";
import Journal from "./pages/Journal";
import Help from "./pages/Help";
import SiteLayout from "@/components/SiteLayout";

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Index />} />
          <Route
            path="/read"
            element={<Navigate to="/read/chapter-3" replace />}
          />
          <Route path="/her-story" element={<HerStory />} />
          <Route
            path="/read/chapter-2"
            element={<Placeholder title="Chapter II" />}
          />
          <Route path="/read/chapter-3" element={<ChapterThree />} />
          <Route
            path="/read/chapter-4"
            element={<Placeholder title="Chapter IV" />}
          />
          <Route path="/stories" element={<Stories />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/help" element={<Help />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </TooltipProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
