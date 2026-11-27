import { useLayoutEffect, useRef } from "react";
/**
 * FLIP for shared elements: the same DOM nodes (marked data-flip) are measured
 * before a state change and animated from their old geometry to the new one.
 */
export function reducedMotion() {
  return (
    typeof window === "undefined" ||
    !window.matchMedia ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
export function useFlip<T>(key: T) {
  const root = useRef<HTMLElement | null>(null);
  const rects = useRef(new Map<string, DOMRect>());
  const capture = () => {
    rects.current.clear();
    root.current
      ?.querySelectorAll<HTMLElement>("[data-flip]")
      .forEach((el) => rects.current.set(el.dataset.flip!, el.getBoundingClientRect()));
  };
  useLayoutEffect(() => {
    if (!root.current || reducedMotion() || rects.current.size === 0) return;
    root.current.querySelectorAll<HTMLElement>("[data-flip]").forEach((el) => {
      const first = rects.current.get(el.dataset.flip!);
      if (!first || typeof el.animate !== "function") return;
      const last = el.getBoundingClientRect();
      if (!last.width || !last.height) return;
      const dx = first.left - last.left;
      const dy = first.top - last.top;
      const sx = first.width / last.width;
      const sy = first.height / last.height;
      if (Math.abs(dx) + Math.abs(dy) < 1 && Math.abs(sx - 1) < 0.01) return;
      el.animate(
        [
          { transformOrigin: "top left", transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
          { transformOrigin: "top left", transform: "none" },
        ],
        { duration: 560, easing: "cubic-bezier(.2,.7,.1,1)" },
      );
    });
    rects.current.clear();
  }, [key]);
  return { root, capture };
}
