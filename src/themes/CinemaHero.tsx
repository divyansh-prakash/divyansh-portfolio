"use client";
import { personalData } from "@/../utils/Data/PersonalData";
import { PointerEvent, useEffect, useRef } from "react";

const credits: [string, string][] = [
  ["starring", "Angular,"],
  ["", "React"],
  ["and", "TypeScript"],
  ["with", "RxJS"],
  ["and", "NgRx Signal Store"],
  ["gadgets by", "Vite,"],
  ["", "Git"],
  ["and", "Claude Code"],
  ["guiding a team of", "Five engineers"],
  ["architecture by", personalData.name],
];

type Ember = {
  x: number;
  y: number;
  size: number;
  speed: number;
  phase: number;
};

/** Embers rising through the scene. They stop when the hero is out of view. */
const useEmbers = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const embers: Ember[] = Array.from({ length: 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 0.6 + Math.random() ** 3 * 3,
      speed: 0.03 + Math.random() * 0.08,
      phase: Math.random() * 6.3,
    }));
    let frame = 0;
    let last = 0;

    const draw = (now: number) => {
      const step = Math.min((now - last) / 1000, 0.05);
      last = now;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      for (const ember of embers) {
        ember.y -= ember.speed * step;
        if (ember.y < -0.02) {
          ember.y = 1.02;
          ember.x = Math.random();
        }
        const x =
          (ember.x + Math.sin(now / 1900 + ember.phase) * 0.012) * width;
        const flicker = 0.55 + Math.sin(now / 160 + ember.phase * 5) * 0.3;
        ctx.globalAlpha = flicker * Math.min(1, ember.y * 2.5);
        ctx.fillStyle = "#ff8a45";
        ctx.beginPath();
        ctx.arc(x, ember.y * height, ember.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha *= 0.08;
        ctx.beginPath();
        ctx.arc(x, ember.y * height, ember.size * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    // Hidden in other themes, so this also keeps the loop off there.
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    });
    watcher.observe(canvas);
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
};

const CinemaHero = () => {
  const embers = useEmbers();

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const style = e.currentTarget.style;
    style.setProperty("--px", (e.clientX / window.innerWidth - 0.5).toFixed(3));
    style.setProperty(
      "--py",
      (e.clientY / window.innerHeight - 0.5).toFixed(3),
    );
  };

  return (
    <section className="cinema-hero cinema-only" onPointerMove={onMove}>
      <div className="cinema-scene" aria-hidden="true">
        <div className="cinema-layer cinema-sky" />
        <div className="cinema-layer cinema-debris" />
        <div className="cinema-layer cinema-figure" />
        <canvas ref={embers} />
      </div>

      <div className="cinema-copy">
        <h1>
          <span className="cinema-billing">{personalData.name} is</span>
          <span className="cinema-title">
            <span>The</span> <span>Architect</span>
          </span>
        </h1>
        <p>
          Senior software engineer at Silverpush. Building large Angular and
          React applications, and guiding the team of 5 behind them.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#contact" className="cinema-button cinema-button-main">
            Get in touch
          </a>
          <a
            href={personalData.resume}
            target="_blank"
            rel="noreferrer"
            className="cinema-button"
          >
            Get resume
          </a>
        </div>
      </div>

      <p className="cinema-credits">
        {credits.map(([role, name]) => (
          <span key={name}>
            {role && <small>{role} </small>}
            {name}{" "}
          </span>
        ))}
      </p>
    </section>
  );
};

export default CinemaHero;
