import { Navigate, useParams } from "react-router-dom";
import { legacyBundleRedirect, getSituationLanding } from "@/data/situations";
import BundleLanding from "./BundleLanding";

/**
 * Handles /bundles/:slug — if :slug is a current situation-landing slug, render
 * the landing. If it's a legacy bundle slug from the old 12-bundle taxonomy,
 * redirect to the situation landing that supersedes it. Otherwise, BundleLanding
 * itself will Navigate back to /bundles.
 */
const LegacyBundleRedirect = () => {
  const { slug } = useParams<{ slug: string }>();
  if (slug && getSituationLanding(slug)) return <BundleLanding />;
  const dest = slug ? legacyBundleRedirect(slug) : null;
  if (dest) return <Navigate to={`/bundles/${dest}`} replace />;
  return <BundleLanding />;
};

export default LegacyBundleRedirect;
