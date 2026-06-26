/**
 * Unified scoping wizard — shared state shape, defaults, validation,
 * and localStorage persistence. One file, one source of truth for
 * every screen the wizard renders.
 */
import { z } from "zod";

export const ORIGIN_IDS = ["pk-factory", "pk-brand", "foreign-brand", "diaspora", "other"] as const;
export const STAGE_IDS = ["domestic-only", "b2b-export", "dtc-active", "established-global"] as const;
export const BOTTLENECK_IDS = [
  "first-intl-order",
  "bypass-payment-blocks",
  "scale-without-bans",
  "find-pk-manufacturer",
  "other",
] as const;
export const TIMELINE_IDS = ["30d", "90d", "this-year", "exploring"] as const;
export const CHANNEL_IDS = ["amazon", "walmart", "etsy", "shopify", "faire", "tiktok-shop", "consult"] as const;

export type OriginId = (typeof ORIGIN_IDS)[number];
export type StageId = (typeof STAGE_IDS)[number];
export type BottleneckId = (typeof BOTTLENECK_IDS)[number];
export type TimelineId = (typeof TIMELINE_IDS)[number];
export type ChannelId = (typeof CHANNEL_IDS)[number];

export type WizardStep = 1 | 2 | "3a" | "3b" | 4 | 5 | 6 | 7 | 8;

export const WIZARD_STEP_ORDER: WizardStep[] = [1, 2, "3a", 4, 5, 6, 7, 8];

export const leadSchema = z.object({
  company: z.string().trim().min(1, "Company name required").max(120),
  name: z.string().trim().min(1, "Your name required").max(80),
  email: z.string().trim().email("Enter a valid email").max(200),
  whatsapp: z.string().trim().max(40).optional().or(z.literal("")),
});

export type Lead = z.infer<typeof leadSchema>;

export type WizardState = {
  step: WizardStep;
  origin?: OriginId;
  stage?: StageId;
  bottleneck?: BottleneckId;
  otherScenario?: string;
  channels: ChannelId[];
  timeline?: TimelineId;
  lead?: Lead;
  /** Service slugs the user has explicitly added/kept in the proposal. */
  serviceSlugs: string[];
  /** Per-unit quantities for services priced as `perUnit`. */
  quantities: Record<string, number>;
  /** If the user landed via /offers/[slug], the seeding offer. */
  offerSlug?: string;
  pricingMode: "flat" | "shared";
  flags: {
    setupIntegrity?: boolean;
    edgeCaseManualScoping?: boolean;
    equityTrack?: boolean;
    /** Slugs the recommender locked into the cart (e.g. liability insurance, diagnostic). */
    forcedSlugs?: string[];
    /** True when the recommender could not infer enough — only the diagnostic SKU is in cart. */
    scopingFallback?: boolean;
  };
  /** ISO timestamp for the resume banner. */
  updatedAt?: string;
};

export const EMPTY_WIZARD_STATE: WizardState = {
  step: 1,
  channels: [],
  serviceSlugs: [],
  quantities: {},
  pricingMode: "flat",
  flags: {},
};

const STORAGE_KEY = "dignitas_wizard_v2";
const LEGACY_STORAGE_KEYS = ["dignitas_wizard_v1"];

/** Best-effort migration of legacy v1 bottleneck IDs to the new objective-based labels. */
const LEGACY_BOTTLENECK_MAP: Record<string, BottleneckId> = {
  trust: "first-intl-order",
  payments: "bypass-payment-blocks",
  "suspension-risk": "scale-without-bans",
  sourcing: "find-pk-manufacturer",
  other: "other",
};

export function loadWizardState(): WizardState | null {
  if (typeof window === "undefined") return null;
  try {
    let raw = window.localStorage.getItem(STORAGE_KEY);
    let isLegacy = false;
    if (!raw) {
      for (const k of LEGACY_STORAGE_KEYS) {
        const legacy = window.localStorage.getItem(k);
        if (legacy) {
          raw = legacy;
          isLegacy = true;
          try { window.localStorage.removeItem(k); } catch { /* ignore */ }
          break;
        }
      }
    }
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<WizardState> & { bottleneck?: string };
    if (!parsed || typeof parsed !== "object") return null;
    if (isLegacy && parsed.bottleneck && parsed.bottleneck in LEGACY_BOTTLENECK_MAP) {
      parsed.bottleneck = LEGACY_BOTTLENECK_MAP[parsed.bottleneck];
    }
    // Drop any bottleneck value that doesn't match the new set.
    if (parsed.bottleneck && !(BOTTLENECK_IDS as readonly string[]).includes(parsed.bottleneck)) {
      delete parsed.bottleneck;
    }
    return { ...EMPTY_WIZARD_STATE, ...(parsed as Partial<WizardState>) };
  } catch {
    return null;
  }
}

export function saveWizardState(state: WizardState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...state, updatedAt: new Date().toISOString() })
    );
  } catch {
    /* quota / private mode — silently drop */
  }
}

export function clearWizardState() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

/** Map a wizard channel chip to a catalog `PLATFORMS.id`. `consult` is a flag, not a platform. */
export function channelToPlatformId(channel: ChannelId): string | null {
  if (channel === "consult") return null;
  return channel;
}
