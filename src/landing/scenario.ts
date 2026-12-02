/** Simple capital recovery: initial outlay divided by monthly net cash. Illustrative arithmetic only. */
export type ScenarioInputs = { capex: number; receipts: number; cost: number };
export function monthlyNet(i: ScenarioInputs): number {
  return i.receipts - i.cost;
}
/** Months to recover the initial outlay, or null when monthly net cash is not positive. */
export function recoveryMonths(i: ScenarioInputs): number | null {
  const net = monthlyNet(i);
  return net > 0 ? i.capex / net : null;
}
export function formatRecovery(months: number | null): string {
  return months === null ? "No recovery" : `${months.toFixed(1)} months`;
}
export const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
