import { useState, useEffect, useContext } from "react";
import { Menu, X, Terminal, Sun, Moon } from "lucide-react";
import { motion as Motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { ThemeContext } from "../../ThemeContext";
import "./css/navbar.css";

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 35 });
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      if (window.scrollY < 100) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Track active section via IntersectionObserver
    const sections = NAV_LINKS.map((link) => link.href.slice(1));
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -60% 0px",
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9, y: -12 },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 380,
        damping: 30,
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: -8,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 25 } },
    exit: { opacity: 0, y: -10 },
  };

  return (
    <header
      className={`header ${isScrolled ? "header-scrolled" : "header-top"}`}
    >
      <Motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <div className="container">
        <div className="inner-row">
          
          {/* Logo */}
          <a href="#" className="logo-link">
            <Motion.div
              className="logo-icon"
              whileHover={{ rotate: 10, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Terminal className="logo-svg" />
            </Motion.div>
            <span className="logo-text">
              Hemanth<span className="logo-accent">.dev</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="nav">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${isActive ? "active-tab" : ""}`}
                >
                  {link.name}
                  {isActive && (
                    <Motion.span
                      layoutId="activeUnderline"
                      className="active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}

            <Motion.a
              href="#contact"
              className="hire-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Hire Me
            </Motion.a>

            <Motion.button
              type="button"
              className="theme-toggle-btn"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              onClick={toggleTheme}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {theme === "dark" ? <Sun className="theme-icon" /> : <Moon className="theme-icon" />}
            </Motion.button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Motion.div
              key={isMenuOpen ? "close" : "menu"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {isMenuOpen ? (
                <X className="menu-icon" />
              ) : (
                <Menu className="menu-icon" />
              )}
            </Motion.div>
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <Motion.div
              className="mobile-nav"
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              {NAV_LINKS.map((link) => (
                <Motion.a
                  key={link.href}
                  href={link.href}
                  className={`mobile-nav-link ${activeSection === link.href.slice(1) ? "mobile-active" : ""}`}
                  variants={itemVariants}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Motion.a>
              ))}

              <Motion.a
                href="#contact"
                className="mobile-hire-btn"
                variants={itemVariants}
                onClick={() => setIsMenuOpen(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Hire Me
              </Motion.a>

              <Motion.button
                type="button"
                className="mobile-theme-toggle-btn"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                variants={itemVariants}
                onClick={(event) => {
                  toggleTheme(event);
                  setIsMenuOpen(false);
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {theme === "dark" ? <Sun className="theme-icon" /> : <Moon className="theme-icon" />}
              </Motion.button>
            </Motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}