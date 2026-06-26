import { Helmet } from "react-helmet-async";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { UnifiedWizard } from "@/components/wizard/UnifiedWizard";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

/**
 * /find-your-fit
 *
 * Single, unified scoping wizard — replaces the legacy split between the
 * conversational flow and the atomic editor. Eight progressive screens,
 * with the lead-capture gate on screen 6 and an interactive proposal
 * workspace on screen 7. URL params `?offer=`, `?services=`, and
 * `?platforms=` pre-seed the workspace and skip the guided portion.
 */
const FindYourFit = () => {
  useDocumentTitle("Build my export plan — Dignitas");

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Helmet>
        <title>Build my export plan — Dignitas</title>
        <meta
          name="description"
          content="Eight quick questions. One transparent, editable proposal. Built for Pakistani factories, brands, and foreign buyers sourcing here."
        />
        <meta property="og:title" content="Build my export plan — Dignitas" />
        <meta
          property="og:description"
          content="Get a custom, itemized export plan with split-payment milestones and a Setup Integrity guarantee."
        />
      </Helmet>
      <SiteHeader />
      <main className="flex-1 py-10 md:py-16">
        <UnifiedWizard />
      </main>
      <SiteFooter />
    </div>
  );
};

export default FindYourFit;
