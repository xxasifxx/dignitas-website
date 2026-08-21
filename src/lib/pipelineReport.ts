/**
 * Reporting maths for the "bring me customers" pipeline.
 *
 * Everything here is pure so the admin dashboard and any future digest email
 * derive identical numbers from the same rows. No hidden grading: the score
 * shown to the buyer on the form is the score we aggregate here.
 */

import { ASSETS, CATEGORIES, MARKETS, CRM_STAGES } from "@/data/leadIntake";

export type PipelineLeadRow = {
  id: string;
  company_name: string;
  contact_name: string;
  email: string;
  phone: string | null;
  country: string | null;
  product_category: string | null;
  price_point: string | null;
  monthly_capacity: string | null;
  target_markets: string[] | null;
  pipeline_sources: string[] | null;
  assets: string[] | null;
  budget_band: string | null;
  timeline: string | null;
  notes: string | null;
  readiness_score: number;
  readiness_tier: string;
  stage: string;
  owner_note: string | null;
  source_path: string | null;
  created_at: string;
};

export type IntakeStepRow = {
  id: string;
  session_id: string;
  wizard: string;
  step: number;
  step_label: string | null;
  action: string;
  created_at: string;
};

const labelFor = (list: { id: string; label: string }[], id: string) =>
  list.find((o) => o.id === id)?.label ?? id;

export const categoryLabel = (id: string) => labelFor(CATEGORIES, id);
export const marketLabel = (id: string) => labelFor(MARKETS, id);
export const assetLabel = (id: string) => labelFor(ASSETS, id);

/** Stage ids we display, in pipeline order, plus a terminal "lost". */
export const STAGE_OPTIONS = [...CRM_STAGES.map((s) => s.id), "lost"];

export type GroupQuality = {
  key: string;
  label: string;
  leads: number;
  avgScore: number;
  qualified: number;
  /** Share of the group's leads that reached a qualified-or-better stage. */
  qualifiedRate: number;
};

const QUALIFIED_STAGES = new Set(["qualified", "call", "proposal", "running"]);

function group(
  leads: PipelineLeadRow[],
  keysOf: (l: PipelineLeadRow) => string[],
  label: (k: string) => string,
): GroupQuality[] {
  const buckets = new Map<string, PipelineLeadRow[]>();
  for (const l of leads) {
    for (const k of keysOf(l)) {
      if (!k) continue;
      const arr = buckets.get(k) ?? [];
      arr.push(l);
      buckets.set(k, arr);
    }
  }
  return [...buckets.entries()]
    .map(([key, rows]) => {
      const qualified = rows.filter((r) => QUALIFIED_STAGES.has(r.stage)).length;
      return {
        key,
        label: label(key),
        leads: rows.length,
        avgScore: Math.round(rows.reduce((s, r) => s + (r.readiness_score ?? 0), 0) / rows.length),
        qualified,
        qualifiedRate: Math.round((qualified / rows.length) * 100),
      };
    })
    .sort((a, b) => b.leads - a.leads || b.avgScore - a.avgScore);
}

export const qualityByCategory = (leads: PipelineLeadRow[]) =>
  group(leads, (l) => [l.product_category ?? ""], categoryLabel);

export const qualityByMarket = (leads: PipelineLeadRow[]) =>
  group(leads, (l) => l.target_markets ?? [], marketLabel);

export type GapStat = {
  key: string;
  label: string;
  /** Leads missing this asset. */
  missing: number;
  missingRate: number;
  /** Leads missing it that never reached a qualified stage — the blocking signal. */
  blocked: number;
  blockedRate: number;
};

/**
 * Which missing assets most often prevent a qualified handoff. `blockedRate` is
 * the share of leads missing the asset that stalled before "qualified".
 */
export function gapAnalysis(leads: PipelineLeadRow[]): GapStat[] {
  if (leads.length === 0) return [];
  return ASSETS.map((asset) => {
    const missing = leads.filter((l) => !(l.assets ?? []).includes(asset.id));
    const blocked = missing.filter((l) => !QUALIFIED_STAGES.has(l.stage));
    return {
      key: asset.id,
      label: asset.label,
      missing: missing.length,
      missingRate: Math.round((missing.length / leads.length) * 100),
      blocked: blocked.length,
      blockedRate: missing.length ? Math.round((blocked.length / missing.length) * 100) : 0,
    };
  })
    .filter((g) => g.missing > 0)
    .sort((a, b) => b.blocked - a.blocked || b.missing - a.missing);
}

export type StageCount = { id: string; label: string; count: number };

export function stageCounts(leads: PipelineLeadRow[]): StageCount[] {
  const labels: Record<string, string> = { lost: "Lost" };
  for (const s of CRM_STAGES) labels[s.id] = s.label;
  return STAGE_OPTIONS.map((id) => ({
    id,
    label: labels[id] ?? id,
    count: leads.filter((l) => l.stage === id).length,
  }));
}

export type StageConversion = {
  id: string;
  label: string;
  /** Leads that reached this stage or a later one (excluding "lost"). */
  reached: number;
  /** Share of all leads that reached this stage. */
  shareOfAll: number;
  /** Share of the previous stage's leads that advanced to this one. */
  stepConversion: number;
};

/**
 * Stage-to-stage conversion. Stages are ordered, so "reached" counts every lead
 * currently sitting at or beyond the stage — a lead in "proposal" already passed
 * "qualified". "lost" is reported separately as a terminal bucket.
 */
export function stageConversion(leads: PipelineLeadRow[]): StageConversion[] {
  const labels: Record<string, string> = { lost: "Lost" };
  for (const s of CRM_STAGES) labels[s.id] = s.label;
  const order = CRM_STAGES.map((s) => s.id);
  const rank = new Map(order.map((id, i) => [id, i]));
  const total = leads.length;

  const rows = order.map((id, i) => {
    const reached = leads.filter((l) => {
      const r = rank.get(l.stage);
      return r !== undefined && r >= i;
    }).length;
    return { id, label: labels[id] ?? id, reached, shareOfAll: total ? Math.round((reached / total) * 100) : 0, stepConversion: 0 };
  });

  for (let i = 1; i < rows.length; i++) {
    const prev = rows[i - 1].reached;
    rows[i].stepConversion = prev ? Math.round((rows[i].reached / prev) * 100) : 0;
  }
  if (rows.length) rows[0].stepConversion = 100;

  const lost = leads.filter((l) => l.stage === "lost").length;
  rows.push({
    id: "lost",
    label: "Lost",
    reached: lost,
    shareOfAll: total ? Math.round((lost / total) * 100) : 0,
    stepConversion: 0,
  });
  return rows;
}

export type FunnelStep = {
  step: number;
  label: string;
  sessions: number;
  /** Sessions retained vs. step 1. */
  retention: number;
  /** Share of this step's sessions that never reached the next step. */
  dropOff: number;
};

/**
 * Drop-off through the intake wizard, measured on distinct sessions that
 * *viewed* each step. Submission is appended as the final step.
 */
export function wizardFunnel(steps: IntakeStepRow[], wizard = "pipeline-apply"): FunnelStep[] {
  const rows = steps.filter((s) => s.wizard === wizard);
  if (rows.length === 0) return [];

  const stepLabels = new Map<number, string>();
  const perStep = new Map<number, Set<string>>();
  for (const r of rows) {
    if (r.action !== "step_view" && r.action !== "submit") continue;
    const n = r.action === "submit" ? 99 : r.step;
    if (r.step_label) stepLabels.set(n, r.step_label);
    const set = perStep.get(n) ?? new Set<string>();
    set.add(r.session_id);
    perStep.set(n, set);
  }

  const ordered = [...perStep.keys()].sort((a, b) => a - b);
  const first = ordered.length ? (perStep.get(ordered[0])?.size ?? 0) : 0;

  return ordered.map((n, i) => {
    const sessions = perStep.get(n)?.size ?? 0;
    const next = i + 1 < ordered.length ? (perStep.get(ordered[i + 1])?.size ?? 0) : sessions;
    return {
      step: n === 99 ? ordered.length : n,
      label: n === 99 ? "Submitted" : (stepLabels.get(n) ?? `Step ${n}`),
      sessions,
      retention: first ? Math.round((sessions / first) * 100) : 0,
      dropOff: sessions ? Math.round(((sessions - next) / sessions) * 100) : 0,
    };
  });
}

/** Rolling-window summary used by the periodic report card. */
export function periodSummary(leads: PipelineLeadRow[], days: number) {
  const cutoff = Date.now() - days * 86_400_000;
  const inWindow = leads.filter((l) => new Date(l.created_at).getTime() >= cutoff);
  const qualified = inWindow.filter((l) => QUALIFIED_STAGES.has(l.stage)).length;
  return {
    days,
    leads: inWindow.length,
    qualified,
    qualifiedRate: inWindow.length ? Math.round((qualified / inWindow.length) * 100) : 0,
    avgScore: inWindow.length
      ? Math.round(inWindow.reduce((s, l) => s + (l.readiness_score ?? 0), 0) / inWindow.length)
      : 0,
    rows: inWindow,
  };
}

/** Plain-text digest — the same numbers, pasteable into email or WhatsApp. */
export function buildDigest(leads: PipelineLeadRow[], steps: IntakeStepRow[], days = 30): string {
  const p = periodSummary(leads, days);
  const cats = qualityByCategory(p.rows).slice(0, 5);
  const markets = qualityByMarket(p.rows).slice(0, 5);
  const gaps = gapAnalysis(p.rows).slice(0, 5);
  const funnel = wizardFunnel(steps);

  const lines = [
    `Dignitas pipeline digest — last ${days} days`,
    ``,
    `Leads: ${p.leads} | Qualified or better: ${p.qualified} (${p.qualifiedRate}%) | Avg readiness: ${p.avgScore}/100`,
    ``,
    `By category:`,
    ...(cats.length
      ? cats.map((c) => `  ${c.label}: ${c.leads} leads, avg ${c.avgScore}, ${c.qualifiedRate}% qualified`)
      : ["  no data"]),
    ``,
    `By target market:`,
    ...(markets.length
      ? markets.map((m) => `  ${m.label}: ${m.leads} leads, avg ${m.avgScore}, ${m.qualifiedRate}% qualified`)
      : ["  no data"]),
    ``,
    `Gaps blocking qualified handoffs:`,
    ...(gaps.length
      ? gaps.map((g) => `  ${g.label}: missing on ${g.missing} leads (${g.blockedRate}% of those stalled)`)
      : ["  no data"]),
    ``,
    `Wizard drop-off:`,
    ...(funnel.length
      ? funnel.map((f) => `  ${f.label}: ${f.sessions} sessions, ${f.retention}% retained, ${f.dropOff}% drop`)
      : ["  no data"]),
  ];
  return lines.join("\n");
}
