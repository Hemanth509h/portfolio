import { useState, useEffect, useRef } from "react";
import { motion as Motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Download } from "lucide-react";
import "./css/hero.css";

const ROLES = ["Full Stack Developer", "DevOps", "Basic Data Analyst"];

const NAME = "P Hemanth Kumar";

const nameVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.45 } },
};

const letterVariants = {
  hidden: { opacity: 0, y: "0.6em", rotate: 12 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 240, damping: 16 } },
};

export function HeroSection() {
  const [roleIdx, setRoleIdx] = useState(0);
  const reduceMotion = useReducedMotion();

  // The hero sinks back and fades as the page scrolls past it
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  // A function, not ranges: the range form is handed to a native scroll timeline
  // that ignores the section target and barely fades.
  const opacity = useTransform(scrollYProgress, (v) => Math.max(0, 1 - v / 0.75));

  useEffect(() => {
    if (reduceMotion) return;
    const interval = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [reduceMotion]);

  const easeCurve = [0.16, 1, 0.3, 1]; // Smooth premium deceleration curve

  return (
    <section className="hero-section" ref={sectionRef}>
      <Motion.div className="hero-content" style={reduceMotion ? undefined : { y, scale, opacity }}>
        <Motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: easeCurve }}
          className="availability-badge"
        >
          <span className="badge-dot"></span>
          Available for new opportunities
        </Motion.div>

        <Motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: easeCurve }}
          className="hero-heading"
        >
          Hi, <br />
          I'm <span className="sr-only">{NAME}</span>
          <Motion.span variants={nameVariants} initial="hidden" animate="show" aria-hidden="true">
            {NAME.split(" ").map((word, w) => (
              <span key={w}>
                {w > 0 && " "}
                <span className="hero-word">
                  {word.split("").map((letter, i) => (
                    <Motion.span key={i} className="hero-letter" variants={letterVariants}>
                      {letter}
                    </Motion.span>
                  ))}
                </span>
              </span>
            ))}
          </Motion.span>
          <br />
          <span className="role-slider-container">
            <AnimatePresence mode="wait">
              <Motion.span
                key={roleIdx}
                initial={{ y: 25, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -25, opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="role-text"
              >
                {ROLES[roleIdx]}
              </Motion.span>
            </AnimatePresence>
          </span>
        </Motion.h1>

        <Motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: easeCurve }}
          className="hero-description"
        >
          I build and deploy web and mobile apps with React, Next.js, React
          Native, Node.js and MongoDB, from the first screen to production.
        </Motion.p>

        <Motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: easeCurve }}
          className="hero-buttons"
        >
          <div className="buttons">
            <Motion.a
              className="btn btn1"
              href="#projects"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              View My Work
              <ArrowRight className="buttonarrowright" />
            </Motion.a>
            <Motion.a
              className="btn btn-outline"
              href="#contact"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Contact Me
            </Motion.a>
            <Motion.a
              className="btn btn-outline"
              href="/Peddaboina_Hemanth_Kumar_CV.pdf"
              download
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Download CV
              <Download className="buttonarrowright" />
            </Motion.a>
          </div>
        </Motion.div>
      </Motion.div>

      <Motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="scroll-indicator"
      >
        <ChevronDown size={32} />
      </Motion.div>
    </section>
  );
}
