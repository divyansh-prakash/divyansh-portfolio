"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Palette } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { playThemeWipe } from "./theme-wipe";
import {
  applyTheme,
  currentTheme,
  DEFAULT_THEME,
  Theme,
  ThemeId,
  themes,
} from "./themes";

const ThemePicker = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState<ThemeId>(DEFAULT_THEME);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isWiping = useRef(false);

  useEffect(() => setActive(currentTheme()), []);

  useEffect(() => {
    if (!isOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const choose = async (theme: Theme) => {
    if (theme.id === active || isWiping.current) return;
    isWiping.current = true;
    setActive(theme.id);
    const box = buttonRef.current?.getBoundingClientRect();
    await playThemeWipe({
      x: box ? box.left + box.width / 2 : window.innerWidth / 2,
      y: box ? box.top + box.height / 2 : 0,
      theme,
      onCovered: () => {
        applyTheme(theme.id);
        // Section heights change with the theme, so re-measure them.
        gsap.registerPlugin(ScrollTrigger);
        requestAnimationFrame(() => ScrollTrigger.refresh());
      },
    });
    isWiping.current = false;
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="theme-menu"
        className="theme-button"
      >
        <Palette className="h-4 w-4" aria-hidden />
        Theme
      </button>

      {isOpen && (
        <fieldset id="theme-menu" className="theme-menu">
          <legend className="sr-only">Choose a theme</legend>
          {themes.map((theme) => (
            <label key={theme.id} className="theme-option">
              <input
                type="radio"
                name="theme"
                value={theme.id}
                checked={active === theme.id}
                onChange={() => choose(theme)}
                className="sr-only"
              />
              <span
                className="theme-swatch"
                style={{ background: theme.swatch[0] }}
                aria-hidden
              >
                <i style={{ background: theme.swatch[1] }} />
                <i style={{ background: theme.swatch[2] }} />
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-bold">{theme.name}</span>
                <span className="text-xs opacity-75">{theme.blurb}</span>
              </span>
            </label>
          ))}
        </fieldset>
      )}
    </div>
  );
};

export default ThemePicker;
