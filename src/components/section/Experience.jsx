import "./css/Experience.css";
import { useRef } from "react";
import { Reveal } from "../Reveal";
import { withInstant } from "../../useReveal";
import { SectionTitle } from "../SectionTitle";
import { motion as Motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Briefcase } from "lucide-react";

// Newest first
const EXPERIENCES = [
  {
    role: "Full Stack Developer Intern",
    company: "STAAD, Tecchash Pvt. Ltd.",
    period: "10/2026 - Present",
    description: [
      "Building STAAD (staad.in), a browser-based teletherapy platform where therapists and clients work together in real time over secure video, with interactive therapy modules and session notes.",
      "Improving front-end and back-end workflows to deliver features for live therapist-client sessions faster.",
    ],
  },
  {
    role: "Web Development Intern (Associate L1)",
    company: "Infotact Solutions, Remote",
    period: "03/2026 - 06/2026",
    description: [
      "Designed, developed, tested, and deployed web applications with HTML, CSS, JavaScript, React.js, and Node.js as part of a remote web development team.",
      "Debugged and resolved issues, took part in code reviews and weekly project reviews, and maintained technical documentation for codebases and APIs.",
    ],
  },
  {
    role: "Diploma Industrial Training",
    company: "The National Small Industries Corporation (NSIC) Technology service Centre, Hyderabad",
    period: "05/2024 - 10/2024",
    description: [
      "Gained hands-on experience in the field of Computer Science and Engineering through a comprehensive 6-month industrial training program at NSIC Technology Service Centre, Hyderabad.",
      "Collaborated with industry professionals, gaining insights into the latest technologies and industry practices, and enhanced my understanding of the software development lifecycle.",
    ],
  },
];

const listVariants = withInstant({
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
});

const bulletVariants = withInstant({
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
});

export function Experience() {
  const reduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section className="section" id="experience">
      <SectionTitle>Experience</SectionTitle>

      <div className="experience-content" ref={timelineRef}>
        {/* Track, plus a line that fills as you scroll */}
        <div className="timeline-line" />
        <Motion.div
          className="timeline-line timeline-line-fill"
          style={{ originY: 0, scaleY: reduceMotion ? 1 : lineProgress }}
        />

        {EXPERIENCES.map((exp, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={idx}
              className={`timeline-item ${isEven ? "reverse" : ""}`}
            >
              {/* Icon Pop-in */}
              <Reveal
                className="timeline-icon"
                from={{ opacity: 0, scale: 0 }}
                delay={0.15}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <Briefcase className="icon" />
              </Reveal>

              {/* Slide-in Card */}
              <Reveal className="timeline-content" from={{ opacity: 0, x: isEven ? 70 : -70 }}>
                <div className="card surface">
                  <div className="card-header">
                    <h3>{exp.role}</h3>
                    <span className="period">{exp.period}</span>
                  </div>

                  <p className="company">{exp.company}</p>

                  <Reveal as="ul" variants={listVariants}>
                    {exp.description.map((item, i) => (
                      <Motion.li key={i} variants={bulletVariants}>
                        {item}
                      </Motion.li>
                    ))}
                  </Reveal>
                </div>
              </Reveal>
            </div>
          );
        })}
      </div>
    </section>
  );
}
