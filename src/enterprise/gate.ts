/** Illustrative pre-feasibility gate. Non-compensatory: strength in one test never offsets another. */
export const GATE_TESTS = ["demand", "capability", "compliance", "economics"] as const;
export type GateTest = (typeof GATE_TESTS)[number];
export type Finding = "unverified" | "accepted" | "adverse";
export type GateOutcome = "STOP" | "HOLD" | "ELIGIBLE_FOR_REVIEW";
export function evaluateGate(findings: Record<GateTest, Finding>): GateOutcome {
  const values = GATE_TESTS.map((k) => findings[k]);
  if (values.includes("adverse")) return "STOP";
  if (values.includes("unverified")) return "HOLD";
  // Eligible only for a separate, authorised review — never an automatic pilot or investment.
  return "ELIGIBLE_FOR_REVIEW";
}
