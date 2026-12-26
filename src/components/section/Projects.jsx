import "./css/projects.css";
import { useState, useRef, useEffect } from "react";
import { Reveal } from "../Reveal";
import { useReveal } from "../../useReveal";
import { SectionTitle } from "../SectionTitle";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Activity, HeartPulse, KeyRound, LogIn, Receipt, ShoppingCart, Smartphone, TrendingUp, Trophy, Wallet, ChevronLeft, ChevronRight } from "lucide-react";

import gigFinanceIcon from "../../assets/projects/gigfinance-icon.webp";
import loginShot from "../../assets/projects/login.webp";
import passUpIcon from "../../assets/projects/passup-icon.webp";
import trendcastShot from "../../assets/projects/trendcast.webp";

import netflix1 from "../../assets/netflix/netflix-1.webp";
import netflix2 from "../../assets/netflix/netflix-2.webp";
import netflix3 from "../../assets/netflix/netflix-3.webp";
import netflix4 from "../../assets/netflix/netflix-4.webp";
import netflix5 from "../../assets/netflix/netflix-5.webp";
import netflix6 from "../../assets/netflix/netflix-6.webp";
import netflix7 from "../../assets/netflix/netflix-7.webp";
import netflix8 from "../../assets/netflix/netflix-8.webp";

import walmart1 from "../../assets/walmart/walmart-1.webp";
import walmart2 from "../../assets/walmart/walmart-2.webp";
import walmart3 from "../../assets/walmart/walmart-3.webp";
import walmart4 from "../../assets/walmart/walmart-4.webp";
import walmart5 from "../../assets/walmart/walmart-5.webp";

/* ================= PROJECT DATA =================
   Card artwork, first match wins:
   images   -> slider    cover -> screenshot
   appIcon  -> app icon  otherwise the lucide `icon` */
const PROJECTS = [
  {
    title: "The Billing Software",
    type: "Python with GUI",
    icon: Receipt,
    description:
      "Billing Software using Python with GUI. Generates PDF bills and stores history in Excel.",
    tags: ["Python", "GUI", "PDF", "Excel"],
    code: "https://github.com/Hemanth509h/The_Billing_Software.git",
    demo: "",
    category: "Full Stack & Web Apps",
  },
  {
    title: "Login & Register (MongoDB)",
    type: "Python + MongoDB",
    icon: LogIn,
    cover: loginShot,
    description:
      "Secure login/register system using Flask and MongoDB with authentication.",
    tags: ["Python", "MongoDB", "HTML", "JavaScript"],
    code: "https://github.com/Hemanth509h/login_an_register.git",
    demo: "https://loginregisterpages.vercel.app/",
    category: "Full Stack & Web Apps",
  },
  {
    title: "Grocery Management System",
    type: "Full Stack",
    icon: ShoppingCart,
    description:
      "Full stack grocery system with billing, database storage and UI.",
    tags: ["Python", "Flask", "MySQL", "JavaScript"],
    code: "https://github.com/Hemanth509h/Grocerly-Management-System.git",
    demo: "https://elitegrocers.vercel.app/",
    category: "Full Stack & Web Apps",
  },
  {
    title: "Trendcast",
    type: "React + Python",
    icon: TrendingUp,
    cover: trendcastShot,
    description:
      "Sales forecasting app. Upload sales data, explore it in interactive dashboards, and predict future trends with time-series models.",
    tags: ["React", "Python", "Data Analysis"],
    code: "https://github.com/Hemanth509h/Trendcast.git",
    demo: "https://trendcasts.vercel.app/",
    category: "Full Stack & Web Apps",
  },
  {
    title: "PhoneLink",
    type: "Android + Linux",
    icon: Smartphone,
    description:
      "Android app and Linux desktop companion that forward notifications and calls over Bluetooth, with no internet needed. Adds Wi-Fi Direct file transfer, clipboard sync and remote control.",
    tags: ["Java", "Python", "Bluetooth", "Wi-Fi Direct", "GitHub Actions"],
    code: "https://github.com/Htnameh50959/PhoneLink",
    demo: "",
    category: "Full Stack & Web Apps",
  },
  {
    title: "Gig Finances",
    type: "Mobile App",
    icon: Wallet,
    appIcon: gigFinanceIcon,
    description:
      "Offline-first finance app for freelancers and gig workers. Tracks work, income, expenses and loans, saves everything on the device, and syncs when back online.",
    tags: ["React Native", "Expo", "TypeScript", "Node.js", "MongoDB"],
    code: "https://github.com/Hemanth509h/GigFinance-app",
    demo: "",
    category: "Full Stack & Web Apps",
  },
  {
    title: "PassUp",
    type: "Mobile App",
    icon: KeyRound,
    appIcon: passUpIcon,
    description:
      "Password manager that encrypts every vault entry with AES-256-GCM. Includes biometric unlock, account recovery, and checks for weak or reused passwords.",
    tags: ["React Native", "Expo", "TypeScript", "Node.js", "MongoDB"],
    code: "https://github.com/Hemanth509h/PassUp",
    demo: "",
    category: "Full Stack & Web Apps",
  },
  {
    title: "Netflix Data Analysis",
    type: "Power BI",
    icon: Activity,
    images: [netflix1, netflix2, netflix3, netflix4, netflix5, netflix6, netflix7, netflix8],
    description: "EDA and visualization on Netflix dataset.",
    tags: ["Power BI", "Data Analysis"],
    code: "https://github.com/Hemanth509h/Data-analysis/tree/main/netflix%20analysis",
    demo: "",
    category: "Data Analysis",
  },
  {
    title: "Walmart Data Analysis",
    type: "Power BI",
    icon: Activity,
    images: [walmart1, walmart2, walmart3, walmart4, walmart5],
    description: "EDA and visualization on Walmart dataset.",
    tags: ["Power BI", "Data Analysis"],
    code: "https://github.com/Hemanth509h/Data-analysis/tree/main/walmart%20analysis",
    demo: "",
    category: "Data Analysis",
  },
  {
    title: "Offline Health Records App",
    type: "Smart India Hackathon 2025",
    icon: HeartPulse,
    description:
      "Offline-first mobile health records app for ASHA health workers, built for Smart India Hackathon (SIH) 2025.",
    highlights: ["Works offline with SQLite storage", "Multilingual support", "Voice-to-text input"],
    tags: ["Mobile", "SQLite", "Offline-first"],
    code: "",
    demo: "",
    category: "🏆 Hackathon Projects",
  },
  {
    title: "SkillEngine",
    type: "VNR Hackathon 2026",
    icon: Trophy,
    description:
      "Blind hiring platform built by Team Vision Vortex at the 24-hour National Level Design-A-Thon at VNR VJIET, Hyderabad, on the theme of Gender Diversity.",
    highlights: ["Ranks anonymized candidates by skill scores", "Tracks fairness metrics", "Built by a team in 24 hours"],
    tags: ["React", "Express", "PostgreSQL", "Supabase"],
    code: "",
    demo: "",
    category: "🏆 Hackathon Projects",
  },
];

/* ================= GROUP ================= */
const groupedProjects = PROJECTS.reduce((acc, project) => {
  if (!acc[project.category]) acc[project.category] = [];
  acc[project.category].push(project);
  return acc;
}, {});

Object.keys(groupedProjects).forEach((key) => {
  groupedProjects[key].reverse();
});

/* ================= COVER ================= */
function ProjectCover({ project }) {
  if (project.images) return <ImageSlider images={project.images} title={project.title} />;

  if (project.cover) {
    return (
      <div className="project-cover">
        <img
          className="project-cover-img"
          src={project.cover}
          alt={`Screenshot of ${project.title}`}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  return (
    <div className="project-cover project-cover-art" aria-hidden="true">
      {project.appIcon ? (
        <img className="project-app-icon" src={project.appIcon} alt="" loading="lazy" decoding="async" />
      ) : (
        <project.icon className="project-cover-icon" strokeWidth={1.5} />
      )}
    </div>
  );
}

/* ================= IMAGE SLIDER ================= */
function ImageSlider({ images, title }) {
  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDirection, e) => {
    e.stopPropagation();
    let nextPage = page + newDirection;
    if (nextPage < 0) nextPage = images.length - 1;
    if (nextPage >= images.length) nextPage = 0;
    setPage([nextPage, newDirection]);
  };

  const current = page;

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      zIndex: 0,
      x: dir < 0 ? 300 : -300,
      opacity: 0
    })
  };

  return (
    <div className="slider" style={{ position: "relative", overflow: "hidden" }}>
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <Motion.img
          key={page}
          src={images[current]}
          alt={`${title} dashboard, page ${current + 1} of ${images.length}`}
          decoding="async"
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className="slider-img"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AnimatePresence>

      <button type="button" aria-label="Previous image" className="slider-btn slider-btn-left" onClick={(e) => paginate(-1, e)}>
        <ChevronLeft size={18} />
      </button>

      <button type="button" aria-label="Next image" className="slider-btn slider-btn-right" onClick={(e) => paginate(1, e)}>
        <ChevronRight size={18} />
      </button>

      <div className="slider-dots">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show image ${i + 1}`}
            aria-current={i === current}
            className={`slider-dot ${i === current ? "active" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              const dir = i > current ? 1 : -1;
              setPage([i, dir]);
            }}
          />
        ))}
      </div>

      <span className="slider-counter">
        {current + 1} / {images.length}
      </span>
    </div>
  );
}

/* ================= ANIMATION VARIANTS ================= */
/* Distance between cards, and how far the row can scroll */
function measureRow(el) {
  const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
  const cardWidth = el.firstElementChild?.offsetWidth ?? el.clientWidth;
  return { step: cardWidth + gap, maxScroll: el.scrollWidth - el.clientWidth };
}

/* ================= COMPONENT ================= */
export function Projects() {
  const easeCurve = [0.16, 1, 0.3, 1];
  const containerRef = useRef(null);
  const cardsState = useReveal(containerRef, 0.35);
  const [scrollIndex, setScrollIndex] = useState(0);
  const [stops, setStops] = useState(1);

  const categories = Object.keys(groupedProjects);
  const [selectedCategory, setSelectedCategory] = useState(categories[0] || "");

  const displayProjects = groupedProjects[selectedCategory] || [];

  // One dot per scroll position, not per card: several cards can fit at once
  useEffect(() => {
    const el = containerRef.current;
    const observer = new ResizeObserver(() => {
      const { step, maxScroll } = measureRow(el);
      setStops(maxScroll > 1 ? Math.max(2, Math.ceil(maxScroll / step - 0.05) + 1) : 1);
    });
    observer.observe(el);
    [...el.children].forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [displayProjects.length, selectedCategory]);

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;
    const { step, maxScroll } = measureRow(el);
    const atEnd = el.scrollLeft >= maxScroll - 2;
    setScrollIndex(atEnd ? stops - 1 : Math.min(Math.round(el.scrollLeft / step), stops - 1));
  };

  const goToStop = (idx) => {
    const el = containerRef.current;
    if (!el) return;
    const { step, maxScroll } = measureRow(el);
    el.scrollTo({ left: Math.min(idx * step, maxScroll) });
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setScrollIndex(0);
    if (containerRef.current) {
      containerRef.current.scrollTo({ left: 0 });
    }
  };

  return (
    <section className="section" id="projects">
      {/* HEADING */}
      <div className="projects-info">
        <SectionTitle>Featured Work</SectionTitle>

        <Reveal as="p" className="section-subtitle" delay={0.15}>
          My full stack & data analysis projects
        </Reveal>
      </div>

      {/* TABS + CAROUSEL */}
      <div className="projects-wrapper">
        {/* CATEGORY TABS */}
        <Reveal className="category-tabs" from={{ opacity: 0, scale: 0.85 }} delay={0.2}>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selectedCategory === category}
              className={`category-tab ${selectedCategory === category ? "active" : ""}`}
              onClick={() => handleCategoryChange(category)}
              style={{ position: "relative" }}
            >
              {selectedCategory === category && (
                <Motion.div
                  layoutId="activeTab"
                  className="active-tab-bg"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="tab-text">{category}</span>
            </button>
          ))}
        </Reveal>

        {/* PROJECT CARDS */}
        <Motion.div
          ref={containerRef}
          onScroll={handleScroll}
          className="projects-container"
          layout
        >
          <AnimatePresence mode="popLayout">
            {displayProjects.map((project, idx) => (
              <Motion.div
                key={project.title}
                layout
                // No scale here: scroll snapping would align to the shrunken card
                initial={{ opacity: 0, y: 70 }}
                // Follows the row, not the card, so cards off to the side are ready too
                animate={cardsState === "hidden" ? { opacity: 0, y: 70 } : { opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 28, transition: { duration: 0.25 } }}
                transition={cardsState === "show" ? { duration: 0.7, delay: Math.min(idx, 2) * 0.12, ease: easeCurve } : { duration: 0 }}
                whileHover={{ y: -8, transition: { type: "spring", stiffness: 320, damping: 24 } }}
                className="project-card surface"
              >
                <ProjectCover project={project} />

                {/* HEADER */}
                <div className="project-header">
                  <project.icon size={22} />
                  <span className="project-type">
                    {project.type}
                  </span>
                </div>

                {/* TITLE */}
                <h3 className="project-title">
                  {project.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="project-description">
                  {project.description}
                </p>

                {/* HACKATHON HIGHLIGHTS (if available) */}
                {project.highlights && (
                  <ul className="project-highlights">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </ul>
                )}

                {/* TAGS */}
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* FOOTER */}
                {(project.code || project.demo) && (
                  <div className="project-footer">
                    {project.code && (
                      <a
                        href={project.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <Github size={16} /> Code
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <ExternalLink size={16} /> Demo
                      </a>
                    )}
                  </div>
                )}
              </Motion.div>
            ))}
          </AnimatePresence>
        </Motion.div>

        {/* DOTS PAGINATION */}
        {stops > 1 && (
          <div className="carousel-controls">
            <button
              type="button"
              className="carousel-arrow"
              aria-label="Previous projects"
              disabled={scrollIndex === 0}
              onClick={() => goToStop(scrollIndex - 1)}
            >
              <ChevronLeft size={20} />
            </button>

            <div className="container-dots">
              {Array.from({ length: stops }, (_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to position ${idx + 1}`}
                  aria-current={scrollIndex === idx}
                  className={`container-dot ${scrollIndex === idx ? "active" : ""}`}
                  onClick={() => goToStop(idx)}
                />
              ))}
            </div>

            <button
              type="button"
              className="carousel-arrow"
              aria-label="Next projects"
              disabled={scrollIndex >= stops - 1}
              onClick={() => goToStop(scrollIndex + 1)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
