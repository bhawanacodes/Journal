import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import HerStory from "./pages/HerStory";
import BookContents from "./pages/BookContents";
import BookClosing from "./pages/BookClosing";
import BookEditor from "./pages/BookEditor";
import BookPrint from "./pages/BookPrint";
import BookReaders from "./pages/BookReaders";
import BookSpread from "./pages/BookSpread";
import Stories from "./pages/Stories";
import Journal from "./pages/Journal";
import Help from "./pages/Help";
import SiteLayout from "@/components/SiteLayout";
import BookLayout from "@/features/book/BookLayout";
import { BookProvider } from "@/features/book/BookProvider";

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <BrowserRouter>
      <BookProvider>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Index />} />
            <Route
              path="/read"
              element={<Navigate to="/read/chapter-3" replace />}
            />
            <Route path="/her-story" element={<HerStory />} />
            <Route element={<BookLayout />}>
              <Route path="/read/:chapterId" element={<BookSpread />} />
              <Route path="/book" element={<BookContents />} />
              <Route path="/book/spread/:chapterId?" element={<BookSpread />} />
              <Route path="/book/closing" element={<BookClosing />} />
              <Route path="/book/journal" element={<Journal />} />
              <Route path="/book/editor/:chapterId?" element={<BookEditor />} />
              <Route path="/book/print" element={<BookPrint />} />
              <Route path="/book/readers" element={<BookReaders />} />
            </Route>
            <Route path="/stories" element={<Stories />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/help" element={<Help />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BookProvider>
    </BrowserRouter>
  </TooltipProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
