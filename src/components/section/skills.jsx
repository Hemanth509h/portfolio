import "./css/skills.css";
import { Reveal } from "../Reveal";
import { SectionTitle } from "../SectionTitle";
import { motion as Motion } from "framer-motion";
import { ChartColumn, Cloud, Code, Database, Sigma, Smartphone, Webhook, Workflow } from "lucide-react";
import { FaAws } from "react-icons/fa6";
import {
  SiCloudflare,
  SiCss,
  SiDocker,
  SiExpo,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiRedis,
  SiSocketdotio,
  SiSqlite,
  SiSupabase,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

// The first category gets the tall card on the left
const SKILL_CATEGORIES = [
  {
    title: "Full Stack Development",
    icon: Code,
    skills: [
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Python", icon: SiPython },
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React Native", icon: Smartphone },
      { name: "Expo", icon: SiExpo },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "FastAPI", icon: SiFastapi },
      { name: "REST APIs", icon: Webhook },
      { name: "Socket.io", icon: SiSocketdotio },
      { name: "JWT Auth", icon: SiJsonwebtokens },
    ],
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: [
      { name: "Docker", icon: SiDocker },
      { name: "AWS", icon: FaAws },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "CI/CD", icon: Workflow },
      { name: "Git", icon: SiGit },
      { name: "Linux", icon: SiLinux },
      { name: "Vercel", icon: SiVercel },
      { name: "Cloudflare Workers", icon: SiCloudflare },
    ],
  },
  {
    title: "Databases & Analytics",
    icon: Database,
    skills: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "Redis", icon: SiRedis },
      { name: "SQLite", icon: SiSqlite },
      { name: "Supabase", icon: SiSupabase },
      { name: "SQL", icon: Database },
      { name: "Python", icon: SiPython },
      { name: "Power BI", icon: ChartColumn },
      { name: "Statistical Analysis", icon: Sigma },
    ],
  },
];

const TILE_FROM = { opacity: 0, scale: 0.4, rotate: -12, y: 20 };
const TILE_SPRING = { type: "spring", stiffness: 260, damping: 18 };

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="skills-header">
        <SectionTitle>Technical Arsenal</SectionTitle>
        <Reveal as="p" className="section-subtitle" delay={0.15}>
          The tools and technologies I use to bring ideas to life.
        </Reveal>
      </div>
      <div className="skills-wrapper">

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal
              key={idx}
              from={{ opacity: 0, y: 60 }}
              amount={0.1}
              whileHover={{ y: -6, transition: { type: "spring", stiffness: 320, damping: 24 } }}
              className="skillscard surface"
            >
              <Reveal as="h3" from={{ opacity: 0, x: -30 }} delay={0.15}>
                <category.icon className="skillscard-icon" aria-hidden="true" />
                {category.title}
              </Reveal>
              <div className="skillslist">
                {category.skills.map((skill, i) => (
                  <Reveal
                    key={skill.name}
                    from={TILE_FROM}
                    delay={0.1 + (i % 4) * 0.07}
                    transition={TILE_SPRING}
                    className="skillitem"
                  >
                    <skill.icon className="skillitem-icon" aria-hidden="true" />
                    <span>{skill.name}</span>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
