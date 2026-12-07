import PublicationPage from "./PublicationPage";
import Undertakings from "./enterprise/Undertakings";
import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Helmet } from "react-helmet-async";
import Shell from "./enterprise/Shell";
import { Home } from "./enterprise/Home";
import {
  Enterprise,
  Prospectus,
  Programmes,
  Participate,
  Founding,
  Unavailable,
} from "./enterprise/Pages";
import Contact from "./enterprise/Contact";
import Newsletter, { NewsletterDraft } from "./enterprise/Newsletter";
import { disposition, PREVIEW_ROUTES } from "./enterprise/routes";
import "./enterprise/site.css";
import "./enterprise/atlas.css";
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
// Draft landings exist only in the editing preview; the published build drops this import and its data.
const LandingPreview = import.meta.env.DEV ? lazy(() => import("./landing/Preview")) : null;
const queryClient = new QueryClient();
function ContactEntry() {
  const { search } = useLocation();
  return <Contact key={search} />;
}
function RetiredRoute() {
  const { pathname } = useLocation();
  const route = disposition(pathname);
  return route.kind === "redirect" && route.to ? (
    <Navigate to={route.to} replace />
  ) : (
    <Unavailable />
  );
}
function Admin() {
  return (
    <>
      <Helmet>
        <title>Private administration — Dignitas</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <Suspense fallback={<p role="status">Loading private administration…</p>}>
        <AdminDashboard />
      </Suspense>
    </>
  );
}
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/admin" element={<Admin />} />
            <Route element={<Shell />}>
              {import.meta.env.VITE_PUBLICATION === "1" && <Route path="/generated/*" element={<PublicationPage />} />}
              <Route index element={<Home />} />
              <Route path="enterprise" element={<Enterprise />} />
              <Route path="undertakings" element={<Undertakings />} />
              <Route path="newsletter" element={<Newsletter />} />
              <Route path={PREVIEW_ROUTES[0].slice(1)} element={<NewsletterDraft />} />
              <Route path="prospectus" element={<Prospectus />} />
              <Route path="programmes" element={<Programmes />} />
              <Route path="contact" element={<ContactEntry />} />
              <Route path="participate" element={<Participate />} />
              <Route path="founding" element={<Founding />} />
              {LandingPreview && (
                <Route path="preview/*" element={<Suspense fallback={null}><LandingPreview /></Suspense>} />
              )}
              <Route path="*" element={<RetiredRoute />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
