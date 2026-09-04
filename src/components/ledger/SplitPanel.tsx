import type { ReactNode } from "react";

/**
 * Split view: a fixed summary panel on the left (what it is, who it's for,
 * price from, one button) with the detail scrolling on the right. On mobile the
 * panel stacks first and the primary action repeats in a sticky bottom bar
 * supplied by the page.
 */
export function SplitPanel({
  panel,
  children,
  className = "",
}: {
  panel: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto grid max-w-6xl gap-10 lg:grid-cols-[20rem_1fr] lg:gap-16 ${className}`}>
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-2xl border border-border bg-card/50 p-6 md:p-7">{panel}</div>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** A labelled fact inside the sticky panel. */
export function PanelFact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-border py-4 first:border-t-0 first:pt-0">
      <p className="type-micro">{label}</p>
      <p className="mt-1.5 text-sm text-foreground/90">{children}</p>
    </div>
  );
}
