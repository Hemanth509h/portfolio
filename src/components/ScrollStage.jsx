import { useRef } from "react";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/* Shrinks and fades a section as its end scrolls off the top of the screen.
   The transform origin is the top edge, so nav links still land in the right place. */
export function ScrollStage({ children }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["end 0.4", "end start"] });
  const scale = useTransform(scrollYProgress, (v) => 1 - v * 0.06);
  const opacity = useTransform(scrollYProgress, (v) => 1 - v * 0.8);

  return (
    <Motion.div ref={ref} style={reduceMotion ? undefined : { scale, opacity, originY: 0 }}>
      {children}
    </Motion.div>
  );
}
