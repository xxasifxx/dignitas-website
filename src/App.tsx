import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useCartSync } from "@/hooks/useCartSync";
import { ScrollToTop } from "@/components/ScrollToTop";
import Index from "./pages/Index";
import ProductPassport from "./pages/ProductPassport";
import AdminDashboard from "./pages/AdminDashboard";
import Store from "./pages/Store";
import ShopProduct from "./pages/ShopProduct";
import Pakistan from "./pages/Pakistan";
import CustomOrder from "./pages/CustomOrder";
import NotFound from "./pages/NotFound";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Bundles from "./pages/Bundles";
import LegacyBundleRedirect from "./pages/LegacyBundleRedirect";
import FindYourFit from "./pages/FindYourFit";
import Contact from "./pages/Contact";
import InquireRedirect from "./pages/InquireRedirect";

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
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/bundles" element={<Bundles />} />
            <Route path="/bundles/:slug" element={<LegacyBundleRedirect />} />
            <Route path="/find-your-fit" element={<FindYourFit />} />
            {/* Legacy three-rail taxonomy — kept for external SEO/inbound
                links. Do not delete without checking referral logs. */}
            <Route path="/pathways/foundation" element={<Navigate to="/bundles/look-legitimate-online" replace />} />
            <Route path="/pathways/sovereign" element={<Navigate to="/bundles/launch-your-own-brand" replace />} />
            <Route path="/pathways/dignitas" element={<Navigate to="/bundles/sell-into-us-this-quarter" replace />} />
            {/* Inquire was merged into Contact (query params trigger the
                prefilled "send proposal" view). Keep route as a redirect
                so old bookmarks and emails still land. */}
            <Route path="/inquire" element={<InquireRedirect />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/manufacturers" element={<Navigate to="/services" replace />} />
            <Route path="/dignitas" element={<Navigate to="/bundles/sell-into-us-this-quarter" replace />} />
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
