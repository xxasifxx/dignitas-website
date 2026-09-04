import type { ReactNode } from "react";

/**
 * Section header for the ledger system: a gold rule on the left, a small-caps
 * label, one serif heading, and at most one supporting sentence. Every section
 * on the site uses this so headings stop competing with each other.
 */
export function SectionRule({
  eyebrow,
  heading,
  children,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  heading: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  if (align === "center") {
    return (
      <div className={`mx-auto max-w-2xl text-center ${className}`}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="type-h2 mt-4">{heading}</h2>
        {children && <p className="type-lead mt-4">{children}</p>}
      </div>
    );
  }

  return (
    <div className={`border-l-2 border-primary/60 pl-5 md:pl-7 ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="type-h2 mt-3">{heading}</h2>
      {children && <p className="type-lead mt-4 max-w-2xl">{children}</p>}
    </div>
  );
}
