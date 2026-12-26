import { useImperativeHandle, useRef } from "react";
import { motion as Motion } from "framer-motion";
import { useReveal, withInstant } from "../useReveal";

const TAGS = { div: Motion.div, p: Motion.p, h2: Motion.h2, h3: Motion.h3, span: Motion.span, ul: Motion.ul };
const EASE = [0.16, 1, 0.3, 1];

/* Plays an entrance every time the element scrolls into view.
   Pass `from` (with optional `delay` / `transition`) for a single element,
   or hidden/show `variants` to drive its children too. */
export function Reveal({ as = "div", ref, amount, from = { opacity: 0, y: 30 }, delay = 0, transition, variants, ...props }) {
  const own = useRef(null);
  useImperativeHandle(ref, () => own.current);
  const state = useReveal(own, amount);
  const Tag = TAGS[as];

  const rest = Object.fromEntries(Object.keys(from).map((key) => [key, key === "opacity" || key === "scale" ? 1 : 0]));
  const single = {
    hidden: { ...from, transition: { duration: 0 } },
    show: { ...rest, transition: { duration: 0.8, ease: EASE, delay, ...transition } },
  };

  return (
    <Tag
      ref={own}
      variants={variants ?? withInstant(single)}
      initial="hidden"
      animate={state}
      {...props}
    />
  );
}
