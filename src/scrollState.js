/* One shared scroll listener that tells animations how the page is moving */
const FAST = 2.2; // pixels per millisecond
const SETTLE_MS = 160;

let lastY = window.scrollY;
let lastTime = 0;
let speed = 0;
let scrolling = false;
let timer = 0;
const waiting = new Set();

window.addEventListener(
  "scroll",
  () => {
    const now = performance.now();
    speed = Math.abs(window.scrollY - lastY) / Math.min(Math.max(now - lastTime, 8), 100);
    lastY = window.scrollY;
    lastTime = now;
    scrolling = true;
    clearTimeout(timer);
    timer = setTimeout(() => {
      scrolling = false;
      speed = 0;
      const callbacks = [...waiting];
      waiting.clear();
      callbacks.forEach((callback) => callback());
    }, SETTLE_MS);
  },
  { passive: true },
);

export const isScrolling = () => scrolling;
export const isScrollingFast = () => speed > FAST;

/* Runs the callback once the page is still. Returns a cancel function. */
export function whenSettled(callback) {
  if (!scrolling) {
    callback();
    return () => {};
  }
  waiting.add(callback);
  return () => waiting.delete(callback);
}
