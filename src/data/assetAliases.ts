/**
 * Umbrella aliases for `Asset` tokens. Used by the solver's
 * `suppress_when_user_owns` check: if metadata declares an umbrella
 * (e.g. `us-entity`), owning any leaf in `ASSET_ALIASES["us-entity"]`
 * satisfies the suppression.
 */
import type { Asset } from "@/lib/catalogSchema";

export const ASSET_ALIASES: Record<string, Asset[]> = {
  "us-entity": ["us-llc", "us-c-corp"],
  "eu-entity": ["eu-oss-vat", "uk-ltd", "offshore-jurisdiction"],
  "pk-tax": ["pk-ntn"],
};

/** Returns true if `owned[]` satisfies any of the suppression `tokens[]`. */
export function userOwnsAny(tokens: string[], owned: Asset[]): boolean {
  if (!tokens.length) return false;
  for (const t of tokens) {
    if (owned.includes(t as Asset)) return true;
    const leaves = ASSET_ALIASES[t];
    if (leaves && leaves.some((l) => owned.includes(l))) return true;
  }
  return false;
}