import { Navigate, useLocation } from "react-router-dom";

/**
 * /inquire was merged into /contact. Preserve any query string so
 * wizard-built proposal links keep working.
 */
export default function InquireRedirect() {
  const loc = useLocation();
  return <Navigate to={`/contact${loc.search}${loc.hash}`} replace />;
}