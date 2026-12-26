import { useEffect, useState } from "react";
import { isScrollingFast, whenSettled } from "./scrollState";

/* "hidden" until `amount` of the element is on screen, then "show" to animate it
   in, or "instant" during a fast scroll, where animating everything that flies
   past would make the page stutter. It resets only when well off screen and the
   page is still, so the entrance can replay without flickering at the edge. */
export function useReveal(ref, amount = 0.2) {
  const [state, setState] = useState("hidden");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelReset = () => {};
    const enter = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < amount) return;
        const next = isScrollingFast() ? "instant" : "show";
        setState((current) => (current === "hidden" ? next : current));
      },
      { threshold: [0, amount] },
    );
    const leave = new IntersectionObserver(
      ([entry]) => {
        cancelReset();
        if (!entry.isIntersecting) cancelReset = whenSettled(() => setState("hidden"));
      },
      { rootMargin: "120px" },
    );
    enter.observe(el);
    leave.observe(el);
    return () => {
      cancelReset();
      enter.disconnect();
      leave.disconnect();
    };
  }, [ref, amount]);

  return state;
}

/* Adds the matching "instant" state to hidden/show variants */
export const withInstant = (variants) => ({
  ...variants,
  instant: { ...variants.show, transition: { duration: 0 } },
});
