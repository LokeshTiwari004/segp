import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import ManagerDashboard from "./pages/ManagerDashboard";
import AttendantFloor from "./pages/AttendantFloor";
import AttendantOrder from "./pages/AttendantOrder";
import Billing from "./pages/Billing";
import KitchenDashboard from "./pages/KitchenDashboard";
import InventoryDashboard from "./pages/InventoryDashboard";
import CustomerMenu from "./pages/CustomerMenu";
import CustomerAI from "./pages/CustomerAI";
import CustomerFeedback from "./pages/CustomerFeedback";
import PlaceholderPage from "./pages/PlaceholderPage";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            
            {/* Manager Routes */}
            <Route path="/manager" element={<ManagerDashboard />} />
            
            {/* Attendant Routes */}
            <Route path="/attendant" element={<AttendantFloor />} />
            <Route path="/attendant/order" element={<AttendantOrder />} />
            
            {/* Billing Route */}
            <Route path="/billing" element={<Billing />} />
            
            {/* Kitchen Routes */}
            <Route path="/kitchen" element={<KitchenDashboard />} />
            
            {/* Inventory Routes */}
            <Route path="/inventory" element={<InventoryDashboard />} />
            
            {/* Customer Routes */}
            <Route path="/customer" element={<CustomerMenu />} />
            <Route path="/customer/ai" element={<CustomerAI />} />
            <Route path="/customer/feedback" element={<CustomerFeedback />} />

            {/* Placeholder for future pages */}
            <Route path="/placeholder" element={<PlaceholderPage />} />

            {/* Catch-all route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
