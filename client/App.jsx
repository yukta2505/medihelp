import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout.jsx";
import { PlaceholderPage } from "./components/PlaceholderPage.jsx";
import Index from "./pages/Index.jsx";
import Results from "./pages/Results.jsx";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout><Index /></Layout>} />
          <Route path="/results" element={<Layout><Results /></Layout>} />
          <Route path="/dose-tracking" element={<Layout><PlaceholderPage title="Dose Tracking" description="Track your medication schedule and set reminders" /></Layout>} />
          <Route path="/family-mode" element={<Layout><PlaceholderPage title="Family Mode" description="Manage medications for family members" /></Layout>} />
          <Route path="*" element={<Layout><NotFound /></Layout>} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")).render(<App />);
