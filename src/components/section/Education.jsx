import "./css/Education.css";
import { Reveal } from "../Reveal";
import { SectionTitle } from "../SectionTitle";
import { GraduationCap } from "lucide-react";

// Newest first
const EDUCATION = [
  {
    degree: "B.Tech in Computer Science and Engineering (Data Science)",
    school: "Hyderabad Institute of Technology and Management (HITAM), Hyderabad",
    period: "2025 - 2028 (Expected)",
  },
  {
    degree: "Diploma in Computer Science and Engineering",
    school: "Ellenki College of Engineering and Technology, Hyderabad",
    period: "2022 - 2025",
  },
];

export function Education() {
  return (
    <section className="section" id="education">
      <SectionTitle>Education</SectionTitle>

      <div className="education-grid">
        {EDUCATION.map((item, idx) => (
          <Reveal
            key={item.degree}
            className="education-card surface"
            style={{ transformPerspective: 900 }}
            from={{ opacity: 0, y: 50, rotateX: -45 }}
            delay={idx * 0.18}
          >
            <div className="education-header">
              <Reveal
                as="span"
                className="education-icon-wrap"
                from={{ scale: 0, rotate: -90 }}
                delay={0.35 + idx * 0.18}
                transition={{ type: "spring", stiffness: 220, damping: 14 }}
              >
                <GraduationCap className="education-icon" aria-hidden="true" />
              </Reveal>
              <span className="period">{item.period}</span>
            </div>
            <Reveal as="h3" from={{ opacity: 0, x: -24 }} delay={0.3 + idx * 0.18}>{item.degree}</Reveal>
            <Reveal as="p" from={{ opacity: 0, x: -24 }} delay={0.4 + idx * 0.18}>{item.school}</Reveal>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
