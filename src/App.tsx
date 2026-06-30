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
import Offers from "./pages/Offers";
import OfferLanding from "./pages/OfferLanding";
import Contact from "./pages/Contact";
import InquireRedirect from "./pages/InquireRedirect";
import Ventures from "./pages/Ventures";
import SolutionsIndex from "./pages/SolutionsIndex";
import SolutionLanding from "./pages/SolutionLanding";
import ScopePruner from "./pages/ScopePruner";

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
            <Route path="/offers" element={<Offers />} />
            <Route path="/offers/:slug" element={<OfferLanding />} />
            <Route path="/ventures" element={<Ventures />} />
            <Route path="/solutions" element={<SolutionsIndex />} />
            <Route path="/solutions/:slug" element={<SolutionLanding />} />
            <Route path="/scope/:slug" element={<ScopePruner />} />
            {/* Legacy wizard route — bulldozed. Send inbound links to the
                solutions index where they can pick a productized engagement. */}
            <Route path="/find-your-fit" element={<Navigate to="/solutions" replace />} />
            {/* Legacy taxonomies — kept as redirects for external/inbound
                links from ads, emails, and indexed pages. */}
            <Route path="/bundles" element={<Navigate to="/offers" replace />} />
            <Route path="/bundles/look-legitimate-online" element={<Navigate to="/offers/look-legit-starter" replace />} />
            <Route path="/bundles/win-the-next-buyer-meeting" element={<Navigate to="/offers/expo-ready-kit" replace />} />
            <Route path="/bundles/clear-eu-customs" element={<Navigate to="/offers/verified-supplier-pack" replace />} />
            <Route path="/bundles/sell-into-us-this-quarter" element={<Navigate to="/offers/us-test-listing-299" replace />} />
            <Route path="/bundles/launch-your-own-brand" element={<Navigate to="/offers/clean-hands-us-anchor" replace />} />
            <Route path="/bundles/grow-whats-selling" element={<Navigate to="/offers/growth-engine-starter" replace />} />
            <Route path="/bundles/:slug" element={<Navigate to="/offers" replace />} />
            <Route path="/pathways/foundation" element={<Navigate to="/offers/look-legit-starter" replace />} />
            <Route path="/pathways/sovereign" element={<Navigate to="/offers/clean-hands-us-anchor" replace />} />
            <Route path="/pathways/dignitas" element={<Navigate to="/offers/us-test-listing-299" replace />} />
            {/* Inquire was merged into Contact (query params trigger the
                prefilled "send proposal" view). Keep route as a redirect
                so old bookmarks and emails still land. */}
            <Route path="/inquire" element={<InquireRedirect />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/manufacturers" element={<Navigate to="/services" replace />} />
            <Route path="/dignitas" element={<Navigate to="/offers/us-test-listing-299" replace />} />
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
