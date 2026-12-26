import { useContext, useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ThemeContext } from "../ThemeContext";
import { isScrolling } from "../scrollState";

// RGB values for the dots and the lines between them
const COLORS = {
  dark: { dot: "255, 159, 10", line: "255, 255, 255" },
  light: { dot: "28, 28, 28", line: "28, 28, 28" },
};
const LINK_DISTANCE = 150;
const SPEED = 14; // pixels per second

const createPoint = () => {
  const angle = Math.random() * Math.PI * 2;
  return {
    // Position is a 0-1 fraction of the screen, so resizing keeps the spread even
    x: Math.random(),
    y: Math.random(),
    vx: Math.cos(angle) * SPEED,
    vy: Math.sin(angle) * SPEED,
    r: 1 + Math.random() * 1.4,
  };
};

/* Slowly drifting, linked dots behind the whole page */
export function Background() {
  const canvasRef = useRef(null);
  const pointsRef = useRef([]);
  const { theme } = useContext(ThemeContext);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const colors = COLORS[theme];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;

    const draw = () => {
      const points = pointsRef.current;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < points.length; i++) {
        const ax = points[i].x * width;
        const ay = points[i].y * height;

        for (let j = i + 1; j < points.length; j++) {
          const bx = points[j].x * width;
          const by = points[j].y * height;
          const distance = Math.hypot(ax - bx, ay - by);
          if (distance > LINK_DISTANCE) continue;
          ctx.strokeStyle = `rgba(${colors.line}, ${0.16 * (1 - distance / LINK_DISTANCE)})`;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(${colors.dot}, 0.5)`;
        ctx.beginPath();
        ctx.arc(ax, ay, points[i].r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.max(24, Math.min(70, Math.round((width * height) / 18000)));
      const points = pointsRef.current;
      while (points.length < count) points.push(createPoint());
      points.length = count;
      draw();
    };

    const tick = (now) => {
      // Rest while the page moves, so scrolling gets the whole frame
      if (isScrolling()) {
        last = 0;
        frame = requestAnimationFrame(tick);
        return;
      }
      // Cap the step so dots don't jump after the tab was in the background
      const seconds = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      for (const point of pointsRef.current) {
        point.x += (point.vx * seconds) / width;
        point.y += (point.vy * seconds) / height;
        if (point.x < 0 || point.x > 1) {
          point.vx *= -1;
          point.x = Math.min(Math.max(point.x, 0), 1);
        }
        if (point.y < 0 || point.y > 1) {
          point.vy *= -1;
          point.y = Math.min(Math.max(point.y, 0), 1);
        }
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduceMotion) frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, [theme, reduceMotion]);

  return <canvas ref={canvasRef} className="background-canvas" aria-hidden="true" />;
}
