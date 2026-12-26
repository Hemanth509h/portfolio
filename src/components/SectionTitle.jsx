import { motion as Motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { withInstant } from "../useReveal";

const container = withInstant({
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
});

const word = withInstant({
  hidden: { opacity: 0, y: 36, rotate: 5 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 170, damping: 17 } },
});

const line = withInstant({
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
});

/* Section heading: words spring in one by one, then an accent line draws itself */
export function SectionTitle({ children }) {
  return (
    <Reveal
      as="h2"
      className="section-title"
      variants={container}
      amount={0.6}
    >
      {children.split(" ").map((text, i) => (
        <span key={i}>
          {i > 0 && " "}
          <Motion.span className="section-title-word" variants={word}>
            {text}
          </Motion.span>
        </span>
      ))}
      <Motion.span className="section-title-line" variants={line} aria-hidden="true" />
    </Reveal>
  );
}
