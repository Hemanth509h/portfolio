import { useRef } from "react";
import { motion as Motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import "./ScrollMarquee.css";

const ROWS = [
  ["React", "Next.js", "React Native", "TypeScript", "Node.js", "Express"],
  ["MongoDB", "Docker", "AWS", "GitHub Actions", "FastAPI", "Redis"],
];

/* Decorative strip: the rows slide in opposite directions as the page scrolls */
export function ScrollMarquee() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const left = useTransform(progress, [0, 1], ["0%", "-30%"]);
  const right = useTransform(progress, [0, 1], ["-30%", "0%"]);

  return (
    <div ref={ref} className="marquee" aria-hidden="true">
      {ROWS.map((row, r) => (
        <Motion.div
          key={r}
          className="marquee-row"
          style={reduceMotion ? undefined : { x: r === 0 ? left : right }}
        >
          {[...row, ...row, ...row].map((name, i) => (
            <span key={i}>{name}</span>
          ))}
        </Motion.div>
      ))}
    </div>
  );
}
