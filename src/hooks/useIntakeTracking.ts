import { useCallback, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";

/**
 * Step-level tracking for multi-step intake wizards.
 *
 * Writes to `intake_step_events` (insert-only from the client) so the admin
 * dashboard can measure drop-off per step without inferring it from page views.
 * Fire-and-forget: a logging failure must never block the buyer.
 */

function sessionId(): string {
  let id = sessionStorage.getItem("dignitas_session_id");
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem("dignitas_session_id", id);
  }
  return id;
}

export type IntakeAction = "step_view" | "step_complete" | "submit" | "abandon";

export function useIntakeTracking(wizard: string) {
  const session = useRef(sessionId());
  const seen = useRef(new Set<string>());

  const track = useCallback(
    (action: IntakeAction, step: number, stepLabel?: string, metadata: Record<string, unknown> = {}) => {
      // De-duplicate step views so back-navigation doesn't inflate the funnel.
      const key = `${action}:${step}`;
      if (action === "step_view" || action === "submit") {
        if (seen.current.has(key)) return;
        seen.current.add(key);
      }
      void supabase
        .from("intake_step_events")
        .insert({
          session_id: session.current,
          wizard,
          step,
          step_label: stepLabel ?? null,
          action,
          metadata: metadata as never,
        })
        .then(({ error }) => {
          if (error) console.error("Intake tracking error:", error.message);
        });
    },
    [wizard],
  );

  return { track, sessionId: session.current };
}
