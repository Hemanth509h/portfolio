import { useState, useEffect } from "react";
import { flushSync } from "react-dom";
import { MotionConfig } from "framer-motion";
import { Routes, Route } from "react-router-dom";
import Home from "./components/page/Home";
import NotFound from "./components/page/NotFound";
import { Background } from "./components/Background";
import { ThemeContext } from "./ThemeContext";

function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  // The inline script in index.html picks the initial theme before first paint.
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "dark");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#000000" : "#f5f5f5");
  }, [theme]);

  const toggleTheme = (event) => {
    const next = theme === "dark" ? "light" : "dark";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (document.startViewTransition && !reduceMotion) {
      // Reveal the new theme as a circle growing from the toggle button
      const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
      const x = left + width / 2;
      const y = top + height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(next));
        document.documentElement.dataset.theme = next;
      });
      transition.ready
        .then(() =>
          document.documentElement.animate(
            { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 550, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
          )
        )
        .catch(() => {}); // Skipped transition: the theme has still changed
    } else {
      setTheme(next);
    }

    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <MotionConfig reducedMotion="user">
        <Background />
        <Router />
      </MotionConfig>
    </ThemeContext.Provider>
  );
}

export default App;
