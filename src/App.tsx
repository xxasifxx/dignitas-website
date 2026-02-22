import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useCartSync } from "@/hooks/useCartSync";
import Index from "./pages/Index";
import Manufacturers from "./pages/Manufacturers";
import ProductPassport from "./pages/ProductPassport";
import AdminDashboard from "./pages/AdminDashboard";
import Store from "./pages/Store";
import ShopProduct from "./pages/ShopProduct";
import Pakistan from "./pages/Pakistan";
import CustomOrder from "./pages/CustomOrder";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function CartSyncWrapper({ children }: { children: React.ReactNode }) {
  useCartSync();
  return <>{children}</>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <CartSyncWrapper>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/manufacturers" element={<Manufacturers />} />
            <Route path="/product/:id" element={<ProductPassport />} />
            <Route path="/template/:templateId" element={<ProductPassport />} />
            <Route path="/store" element={<Store />} />
            <Route path="/shop/:handle" element={<ShopProduct />} />
            <Route path="/pakistan" element={<Pakistan />} />
            <Route path="/custom" element={<CustomOrder />} />
            <Route path="/admin" element={<AdminDashboard />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </CartSyncWrapper>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
