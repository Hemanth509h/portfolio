import { useRef, useEffect, useState } from "react";
import "./css/Aboutme.css";
import image from "../../assets/portrait.webp";
import { Reveal } from "../Reveal";
import { useReveal } from "../../useReveal";
import { SectionTitle } from "../SectionTitle";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Code2, Database, Layout, Terminal } from "lucide-react";

const stats = [
  {
    label: "Years Experience",
    value: "2+",
    icon: Terminal,
  },
  {
    label: "Projects Completed",
    value: "10+",
    icon: Layout,
  },
  {
    label: "Technologies",
    value: "25+",
    icon: Code2,
  }
];

function AnimatedCounter({ value }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useReveal(ref, 0.5) !== "hidden";

  const numericVal = parseInt(value, 10) || 0;
  const suffix = value.replace(numericVal.toString(), "");

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = numericVal;
      if (start === end) return;

      const duration = 1200; // 1.2s
      const steps = 60;
      const stepTime = duration / steps;
      const increment = end / steps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, stepTime);

      return () => {
        clearInterval(timer);
        setCount(0);
      };
    }
  }, [isInView, numericVal]);

  return <span ref={ref}>{isInView ? `${count}${suffix}` : `0${suffix}`}</span>;
}

export function Aboutme() {
  const easeCurve = [0.16, 1, 0.3, 1];
  const reduceMotion = useReducedMotion();

  // The photo is taller than its frame and drifts inside it while scrolling
  const photoRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["-12%", "0%"]);

  return (
    <section className="section" id="about">
      <div>
        <SectionTitle>About Me</SectionTitle>

        <Reveal as="p" className="section-subtitle" delay={0.15}>
          Full stack developer building web and mobile products across health tech, fintech, security and developer tools.
        </Reveal>
      </div>

      <div className="aboutmecontainer surface">
        <Reveal ref={photoRef} className="about-img" variants={{ hidden: {}, show: {}, instant: {} }}>
          <Motion.img
            src={image}
            alt="Peddaboina Hemanth Kumar"
            width={800}
            height={1422}
            loading="lazy"
            decoding="async"
            style={reduceMotion ? undefined : { y: photoY }}
            variants={{
              hidden: { opacity: 0, scale: 1.35 },
              show: { opacity: 1, scale: 1, transition: { duration: 1.3, ease: easeCurve } },
              instant: { opacity: 1, scale: 1, transition: { duration: 0 } },
            }}
          />
        </Reveal>

        <div className="about-description2">
          <Reveal as="h3" from={{ opacity: 0, x: 50 }}>From idea to deployed product.</Reveal>
          <Reveal as="p" from={{ opacity: 0, x: 50 }} delay={0.1}>
            I'm Peddaboina Hemanth Kumar, a full stack developer pursuing a B.Tech in Computer Science (Data Science). I build and deploy web and mobile applications with React, Next.js, React Native, Node.js, Express and MongoDB.
          </Reveal>
          <Reveal as="p" from={{ opacity: 0, x: 50 }} delay={0.1}>
            I work on REST API design, JWT authentication and offline-first data sync, and I use Docker, GitHub Actions and AWS to get projects into production.
          </Reveal>
          <div className="stats">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <Reveal
                  key={i}
                  from={{ opacity: 0, y: 40, scale: 0.8 }}
                  delay={0.1 + i * 0.12}
                  whileHover={{ y: -4, transition: { type: "spring", stiffness: 320, damping: 24 } }}
                  className="stats-card"
                >
                  <Icon className="statsicon" />
                  <span className="statsvalue">
                    <AnimatedCounter value={stat.value} />
                  </span>
                  <span className="statslabel">{stat.label}</span>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
