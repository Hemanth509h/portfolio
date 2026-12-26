import { useEffect } from "react";

/* Moves a soft highlight on `.surface` cards to follow the mouse (see index.css) */
export function useCardSpotlight() {
  useEffect(() => {
    let current = null;

    const clear = () => {
      current?.style.removeProperty("--spot-x");
      current?.style.removeProperty("--spot-y");
      current = null;
    };

    const onMove = (event) => {
      if (event.pointerType !== "mouse") return;
      const card = event.target.closest?.(".surface") ?? null;
      if (card !== current) clear();
      if (!card) return;
      const { left, top } = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - top}px`);
      current = card;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", clear);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", clear);
      clear();
    };
  }, []);
}
