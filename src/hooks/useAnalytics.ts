import { useEffect, useRef, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";

function getSessionId(): string {
  let id = sessionStorage.getItem("dignitas_session_id");
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem("dignitas_session_id", id);
  }
  return id;
}

export function useAnalytics(page: string) {
  const sessionId = useRef(getSessionId());
  const scrollThresholds = useRef(new Set<number>());
  const trackedSections = useRef(new Set<string>());

  const trackEvent = useCallback(
    async (eventType: string, metadata: Record<string, unknown> = {}) => {
      try {
        await supabase.from("page_events").insert({
          event_type: eventType,
          page,
          session_id: sessionId.current,
          metadata: metadata as unknown as Json,
        });
      } catch (e) {
        console.error("Analytics error:", e);
      }
    },
    [page]
  );

  // Page view on mount
  useEffect(() => {
    trackEvent("page_view", {
      referrer: document.referrer || null,
      url: window.location.href,
    });
  }, [trackEvent]);

  // Scroll depth tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = Math.round((scrollTop / docHeight) * 100);

      for (const threshold of [25, 50, 75, 100]) {
        if (pct >= threshold && !scrollThresholds.current.has(threshold)) {
          scrollThresholds.current.add(threshold);
          trackEvent("scroll_depth", { depth: threshold });
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [trackEvent]);

  // Section visibility via Intersection Observer
  const observeSection = useCallback(
    (el: HTMLElement | null, sectionName: string) => {
      if (!el || trackedSections.current.has(sectionName)) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !trackedSections.current.has(sectionName)) {
            trackedSections.current.add(sectionName);
            trackEvent("section_view", { section: sectionName });
            observer.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(el);
    },
    [trackEvent]
  );

  return { trackEvent, observeSection };
}
