import { Theme } from "./themes";

type Wipe = {
  x: number;
  y: number;
  theme: Theme;
  /** Called once the screen is fully covered, so the swap is never seen. */
  onCovered: () => void;
};

const CELL = 44;
const GROW = 520;
const HOLD = 260;
const SHRINK = 480;
/** Share of each phase spent spreading outwards rather than growing. */
const SPREAD = 0.6;

/** Halftone dots swell out from the button, swap the theme, then clear. */
export const playThemeWipe = ({ x, y, theme, onCovered }: Wipe) => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (reduced || !ctx) {
    onCovered();
    return Promise.resolve();
  }

  if (theme.universe === "cinema") return playBlastDoors(theme, onCovered);

  const width = window.innerWidth;
  const height = window.innerHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.className = "theme-wipe";
  canvas.setAttribute("aria-hidden", "true");
  ctx.scale(ratio, ratio);

  const word = document.createElement("div");
  word.className = "theme-sfx";
  word.setAttribute("aria-hidden", "true");
  word.textContent = theme.sfx;
  document.body.append(canvas, word);

  const far = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
  const dots: { x: number; y: number; delay: number }[] = [];
  for (let row = 0; row * CELL * 0.5 <= height + CELL; row++) {
    for (let col = 0; col * CELL <= width + CELL; col++) {
      const dx = col * CELL + (row % 2) * CELL * 0.5;
      const dy = row * CELL * 0.5;
      dots.push({
        x: dx,
        y: dy,
        delay: (Math.hypot(dx - x, dy - y) / far) * SPREAD,
      });
    }
  }

  const draw = (progress: number, shrinking: boolean) => {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = theme.swatch[1];
    ctx.beginPath();
    for (const dot of dots) {
      const t = Math.min(Math.max((progress - dot.delay) / (1 - SPREAD), 0), 1);
      const radius = (shrinking ? 1 - t : t) * CELL * 0.56;
      if (radius <= 0) continue;
      ctx.moveTo(dot.x + radius, dot.y);
      ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
    }
    ctx.fill();
  };

  return new Promise<void>((resolve) => {
    let covered = false;
    let start = 0;
    const cover = () => {
      if (covered) return;
      covered = true;
      onCovered();
    };
    const finish = () => {
      cover();
      canvas.remove();
      word.remove();
      resolve();
    };
    // Frames pause in a background tab, so never rely on them to finish.
    const fallback = window.setTimeout(finish, 3000);

    const frame = (now: number) => {
      start ||= now;
      const elapsed = now - start;
      if (elapsed < GROW) {
        draw(elapsed / GROW, false);
      } else if (elapsed < GROW + HOLD) {
        draw(1, false);
        cover();
      } else if (elapsed < GROW + HOLD + SHRINK) {
        cover();
        word.classList.add("is-leaving");
        draw((elapsed - GROW - HOLD) / SHRINK, true);
      } else {
        window.clearTimeout(fallback);
        finish();
        return;
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
};

/** Two steel doors slam shut on the title, flash, and part on the new theme. */
const playBlastDoors = (theme: Theme, onCovered: () => void) => {
  const doors = document.createElement("div");
  doors.className = "blast-doors";
  doors.setAttribute("aria-hidden", "true");
  const title = document.createElement("b");
  title.textContent = theme.sfx;
  doors.append(document.createElement("i"), document.createElement("i"), title);
  document.body.append(doors);

  return new Promise<void>((resolve) => {
    window.setTimeout(() => {
      onCovered();
      doors.classList.add("is-shut");
    }, 420);
    window.setTimeout(() => doors.classList.add("is-opening"), 1250);
    window.setTimeout(() => {
      doors.remove();
      resolve();
    }, 1900);
  });
};
