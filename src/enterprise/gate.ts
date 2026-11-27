/**
 * Illustrative pre-feasibility gate. Non-compensatory and fail-closed:
 * an adverse finding stops; a missing, unknown or invalid finding holds.
 * The result is an illustration of discipline, never an authorisation.
 */
export const GATE_TESTS = ["demand", "capability", "compliance", "economics"] as const;
export type GateTest = (typeof GATE_TESTS)[number];
export const FINDINGS = ["unverified", "accepted", "adverse"] as const;
export type Finding = (typeof FINDINGS)[number];
export type GateOutcome = "STOP" | "HOLD" | "ELIGIBLE_FOR_REVIEW";
export function evaluateGate(findings: Partial<Record<string, unknown>> | null | undefined): GateOutcome {
  const values = GATE_TESTS.map((k) => findings?.[k]);
  if (values.includes("adverse")) return "STOP";
  if (values.some((v) => v !== "accepted")) return "HOLD";
  // Eligible only for a separate, authorised review — never an automatic pilot, order or investment.
  return "ELIGIBLE_FOR_REVIEW";
}
