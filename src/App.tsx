import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Consulting from "./pages/Consulting";
import BookConsultation from "./pages/BookConsultation";
import JavaInternship from "./pages/JavaInternship";
import PythonInternship from "./pages/PythonInternship";
import CareerApplication from "./pages/CareerApplication";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/consulting" element={<Consulting />} />
          <Route path="/book-consultation" element={<BookConsultation />} />
          <Route path="/careers/java-intern" element={<JavaInternship />} />
          <Route path="/careers/python-intern" element={<PythonInternship />} />
          <Route path="/careers/apply/:role" element={<CareerApplication />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
