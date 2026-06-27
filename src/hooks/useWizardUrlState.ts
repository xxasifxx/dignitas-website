/**
 * URL-bound wizard state. Owns the full `SolverInput` shape, mirrors it into
 * `history.replaceState` so every selection is shareable, and re-runs `solve()`
 * on every change.
 *
 * URL params (all optional):
 *   ?personas=pk-factory,pk-brand
 *   ?objectives=us-market,payment-rails
 *   ?regions=US,EU
 *   ?channels=amazon,shopify
 *   ?timeline=rush-30d
 *   ?capital=revenue-share
 *   ?partner=acme
 *   ?situation=us-now   (one-shot preset; consumed and stripped on first read)
 *
 * Unknown tokens are dropped silently — we never throw on bad URL input.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ALL_ASSETS, ALL_PERSONAS, type Asset, type Objective, type Persona, type Region } from "@/lib/catalogSchema";
import { solve, type Proposal, type SolverInput } from "@/lib/wizardSolver";

const VALID_PERSONAS = new Set<string>(ALL_PERSONAS);
const VALID_OBJECTIVES = new Set<Objective>([
  "us-market", "eu-market", "uk-market", "gcc-market",
  "payment-rails", "suspension-defense", "first-intl-order",
  "find-pk-manufacturer", "domestic-b2b",
]);
const VALID_REGIONS = new Set<Region>(["US", "EU", "UK", "GCC", "PK"]);
const VALID_CHANNELS = new Set<string>([
  "amazon", "walmart", "shopify", "etsy", "ebay",
  "tiktok-shop", "faire", "alibaba-gold", "alibaba-verified",
  "owned-web", "domestic-b2b",
]);
const VALID_ASSETS = new Set<string>(ALL_ASSETS);
const VALID_GMV_BUCKETS = new Set<number>([5000, 25000, 75000, 150000]);
const VALID_TIMELINE = new Set<SolverInput["timeline"]>(["standard", "rush-30d"]);
const VALID_CAPITAL = new Set<SolverInput["capital"]>(["upfront", "revenue-share"]);

/** Homepage-rung preset aliases. Read once on first mount, then stripped. */
const SITUATION_PRESETS: Record<string, Partial<SolverInput>> = {
  integrity:        { personas: ["pk-factory", "pk-brand"], objectives: ["us-market", "suspension-defense"], regions: ["US"] },
  credibility:      { personas: ["pk-factory"], objectives: ["first-intl-order"] },
  expo:             { personas: ["pk-factory"], objectives: ["first-intl-order"] },
  "eu-customs":     { personas: ["pk-factory", "pk-brand"], objectives: ["eu-market"], regions: ["EU"] },
  "us-now":         { personas: ["pk-factory", "pk-brand"], objectives: ["us-market", "payment-rails"], regions: ["US"], capital: "revenue-share", timeline: "rush-30d" },
  "own-brand":      { personas: ["pk-factory", "pk-brand"], objectives: ["us-market"], regions: ["US"] },
  "already-selling":{ personas: ["pk-brand"], objectives: ["us-market"], regions: ["US"] },
};

const EMPTY: SolverInput = {
  personas: [],
  hasForeignEntity: false,
  objectives: [],
  regions: [],
  channels: [],
  timeline: "standard",
  capital: "upfront",
  assets: [],
};

function parseList<T>(raw: string | null, valid: Set<string>): T[] {
  if (!raw) return [];
  return raw.split(",").map((s) => s.trim()).filter((s) => valid.has(s)) as T[];
}

function readFromUrl(): SolverInput {
  if (typeof window === "undefined") return EMPTY;
  const p = new URLSearchParams(window.location.search);
  const personas = parseList<Persona>(p.get("personas"), VALID_PERSONAS as Set<string>);
  const objectives = parseList<Objective>(p.get("objectives"), VALID_OBJECTIVES as Set<string>);
  const regions = parseList<Region>(p.get("regions"), VALID_REGIONS as Set<string>);
  const channels = parseList<string>(p.get("channels"), VALID_CHANNELS);
  const assets = parseList<Asset>(p.get("assets"), VALID_ASSETS);
  const gmvRaw = parseInt(p.get("gmv") ?? "", 10);
  const projectedMonthlyGmv = VALID_GMV_BUCKETS.has(gmvRaw) ? gmvRaw : undefined;
  const timeline = (p.get("timeline") && VALID_TIMELINE.has(p.get("timeline") as SolverInput["timeline"]))
    ? (p.get("timeline") as SolverInput["timeline"]) : "standard";
  const capital = (p.get("capital") && VALID_CAPITAL.has(p.get("capital") as SolverInput["capital"]))
    ? (p.get("capital") as SolverInput["capital"]) : "upfront";
  const partner = p.get("partner")?.trim() || undefined;
  const hasForeignEntity = personas.includes("diaspora") || personas.includes("foreign-brand");

  let base: SolverInput = {
    personas, objectives, regions, channels, timeline, capital,
    hasForeignEntity, partnerId: partner, assets, projectedMonthlyGmv,
  };

  // One-shot situation preset: only applied when the wizard is otherwise empty.
  const sit = p.get("situation");
  if (sit && SITUATION_PRESETS[sit] && personas.length === 0 && objectives.length === 0) {
    base = { ...base, ...SITUATION_PRESETS[sit] };
    base.hasForeignEntity = base.personas.includes("diaspora") || base.personas.includes("foreign-brand");
  }
  return base;
}

function writeToUrl(state: SolverInput) {
  if (typeof window === "undefined") return;
  const p = new URLSearchParams(window.location.search);
  const setOrDel = (k: string, v: string) => {
    if (v) p.set(k, v);
    else p.delete(k);
  };
  setOrDel("personas", state.personas.join(","));
  setOrDel("objectives", state.objectives.join(","));
  setOrDel("regions", state.regions.join(","));
  setOrDel("channels", state.channels.join(","));
  setOrDel("assets", state.assets.join(","));
  setOrDel("gmv", state.projectedMonthlyGmv ? String(state.projectedMonthlyGmv) : "");
  setOrDel("timeline", state.timeline === "standard" ? "" : state.timeline);
  setOrDel("capital", state.capital === "upfront" ? "" : state.capital);
  setOrDel("partner", state.partnerId ?? "");
  // Strip the one-shot situation preset once it's been consumed.
  p.delete("situation");
  const qs = p.toString();
  const url = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
  window.history.replaceState(window.history.state, "", url);
}

export function useWizardUrlState() {
  const [state, setState] = useState<SolverInput>(() => readFromUrl());
  const writeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Flush initial situation-preset back into URL so the canonical shareable form takes over.
  useEffect(() => {
    writeToUrl(state);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (writeTimer.current) clearTimeout(writeTimer.current);
    writeTimer.current = setTimeout(() => writeToUrl(state), 120);
    return () => {
      if (writeTimer.current) clearTimeout(writeTimer.current);
    };
  }, [state]);

  const toggleIn = useCallback(<K extends "personas" | "objectives" | "regions" | "channels" | "assets">(
    field: K, value: SolverInput[K][number],
  ) => {
    setState((prev) => {
      const arr = prev[field] as readonly string[];
      const next = arr.includes(value as string)
        ? (arr.filter((x) => x !== value) as SolverInput[K])
        : ([...arr, value] as SolverInput[K]);
      const out = { ...prev, [field]: next } as SolverInput;
      if (field === "personas") {
        out.hasForeignEntity = out.personas.includes("diaspora") || out.personas.includes("foreign-brand");
      }
      if (field === "objectives") {
        // Region mutex: UK/GCC objectives can't coexist with US/EU.
        const objs = out.objectives;
        const hasOfframp = objs.includes("uk-market") || objs.includes("gcc-market");
        const hasMain = objs.includes("us-market") || objs.includes("eu-market");
        if (hasOfframp && hasMain) {
          out.objectives = objs.filter((o) => o === value) as typeof out.objectives;
        }
        // EU + rush is Phase 2 — silently demote rush.
        if (out.objectives.includes("eu-market") && out.timeline === "rush-30d") {
          out.timeline = "standard";
        }
      }
      if (field === "regions") {
        const r = out.regions;
        const hasOfframp = r.includes("UK") || r.includes("GCC");
        const hasMain = r.includes("US") || r.includes("EU");
        if (hasOfframp && hasMain) {
          out.regions = r.filter((x) => x === value) as typeof out.regions;
        }
      }
      return out;
    });
  }, []);

  const set = useCallback(<K extends keyof SolverInput>(field: K, value: SolverInput[K]) => {
    setState((prev) => {
      const next = { ...prev, [field]: value };
      // Guard: prevent rush on EU.
      if (field === "timeline" && value === "rush-30d" && next.objectives.includes("eu-market")) {
        next.timeline = "standard";
      }
      return next;
    });
  }, []);

  const reset = useCallback(() => setState(EMPTY), []);

  const proposal: Proposal = useMemo(() => solve(state), [state]);

  const shareableUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    return window.location.href;
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps

  return { state, set, toggleIn, reset, proposal, shareableUrl };
}