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
import Founding from "./pages/Founding";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Offers from "./pages/Offers";
import OfferLanding from "./pages/OfferLanding";
import Contact from "./pages/Contact";
import InquireRedirect from "./pages/InquireRedirect";
import Ventures from "./pages/Ventures";
import SolutionsIndex from "./pages/SolutionsIndex";
import PracticeLanding from "./pages/PracticeLanding";
import BundleLanding from "./pages/BundleLanding";
import ScopePruner from "./pages/ScopePruner";
import ManufacturerApply from "./pages/ManufacturerApply";
import BrandPassportIndex from "./pages/BrandPassportIndex";
import GetCustomers from "./pages/GetCustomers";
import PipelineApply from "./pages/PipelineApply";
import BrandPortal from "./pages/BrandPortal";
import NetworkPage from "./pages/NetworkPage";
import Prospectus from "./pages/Prospectus";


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
            <Route path="/founding" element={<Founding />} />
            <Route path="/how-it-works" element={<NetworkPage />} />
            <Route path="/how-it-works/trust-standard" element={<NetworkPage />} />
            <Route path="/how-it-works/commitment-and-recourse" element={<NetworkPage />} />
            <Route path="/how-it-works/shared-infrastructure" element={<NetworkPage />} />
            <Route path="/how-it-works/network-governance" element={<NetworkPage />} />
            <Route path="/network" element={<NetworkPage />} />
            <Route path="/find" element={<NetworkPage />} />
            <Route path="/provide" element={<NetworkPage />} />
            <Route path="/operate" element={<NetworkPage />} />
            <Route path="/build-with-dignitas" element={<NetworkPage />} />
            <Route path="/infrastructure" element={<NetworkPage />} />
            <Route path="/export" element={<NetworkPage />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/offers/:slug" element={<OfferLanding />} />
            <Route path="/ventures" element={<Ventures />} />
            <Route path="/prospectus" element={<Prospectus />} />
              <Route path="/prospectus/:chapter" element={<Prospectus />} />
            {/* Demand generation — the one surface where we carry outcome risk. */}
            <Route path="/get-customers" element={<GetCustomers />} />
            <Route path="/get-customers/apply" element={<PipelineApply />} />
            <Route path="/solutions" element={<SolutionsIndex />} />
            <Route path="/solutions/:slug" element={<PracticeLanding />} />
            <Route path="/bundles/:slug" element={<BundleLanding />} />
            <Route path="/scope/:slug" element={<ScopePruner />} />
            {/* Legacy wizard route — bulldozed. Send inbound links to the
                solutions index where they can pick a productized engagement. */}
            <Route path="/find-your-fit" element={<Navigate to="/solutions" replace />} />
            {/* Legacy /bundles/* → old offers redirects removed; /bundles/*
                is now a real route for cross-practice bundle landings. Old
                pathway slugs still redirect for external inbound. */}
            <Route path="/pathways/foundation" element={<Navigate to="/offers/look-legit-starter" replace />} />
            <Route path="/pathways/sovereign" element={<Navigate to="/offers/clean-hands-us-anchor" replace />} />
            <Route path="/pathways/dignitas" element={<Navigate to="/offers/us-test-listing-299" replace />} />
            {/* Inquire was merged into Contact (query params trigger the
                prefilled "send proposal" view). Keep route as a redirect
                so old bookmarks and emails still land. */}
            <Route path="/inquire" element={<InquireRedirect />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/manufacturers" element={<Navigate to="/services" replace />} />
            <Route path="/manufacturers/apply" element={<ManufacturerApply />} />
            <Route path="/m/:slug" element={<BrandPassportIndex />} />
            {/* Token-gated manufacturer portal — edit product details, mint NFC URLs. */}
            <Route path="/m/:slug/manage" element={<BrandPortal />} />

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
