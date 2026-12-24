/**
 * Every look the site can wear. To add one:
 *  1. add an entry here,
 *  2. add its colours in themes.css under [data-theme="<id>"].
 * Themes with universe "comic" also get the comic cover, panels and wording.
 */
export const themes = [
  {
    id: "original",
    universe: "none",
    name: "Original",
    blurb: "Dark red, as designed",
    sfx: "Reset!",
    swatch: ["#050505", "#dc2626", "#ffffff"],
  },
  {
    id: "press",
    universe: "comic",
    name: "Four-Colour Press",
    blurb: "Bright ink on fresh paper",
    sfx: "Shipped!",
    swatch: ["#d8f2fc", "#c9005b", "#ffe500"],
  },
  {
    id: "night",
    universe: "comic",
    name: "Night Deploy",
    blurb: "Rooftops after dark",
    sfx: "Merged!",
    swatch: ["#151b45", "#ff6b81", "#ffb020"],
  },
  {
    id: "cosmos",
    universe: "comic",
    name: "Deep Cosmos",
    blurb: "Far beyond the browser",
    sfx: "Launched!",
    swatch: ["#2b0b45", "#ff8a4c", "#36e8cb"],
  },
] as const;

export type Theme = (typeof themes)[number];
export type ThemeId = Theme["id"];

/** What a first-time visitor sees. */
export const DEFAULT_THEME: ThemeId = "original";
export const STORAGE_KEY = "portfolio-theme";
export const THEME_EVENT = "themechange";

export const findTheme = (id?: string | null) =>
  themes.find((t) => t.id === id);

export const currentTheme = (): ThemeId =>
  findTheme(document.documentElement.dataset.theme)?.id ?? DEFAULT_THEME;

export const applyTheme = (id: ThemeId) => {
  const theme = findTheme(id);
  if (!theme) return;
  document.documentElement.dataset.theme = theme.id;
  document.documentElement.dataset.universe = theme.universe;
  try {
    localStorage.setItem(STORAGE_KEY, theme.id);
  } catch {
    // Storage can be blocked. The theme still applies to this visit.
  }
  window.dispatchEvent(new Event(THEME_EVENT));
};

/**
 * Runs before first paint, so a saved theme never flashes the default one.
 * A link such as /?theme=night opens the site in that theme.
 */
export const themeBootScript = `(function(){var m=${JSON.stringify(
  Object.fromEntries(themes.map((t) => [t.id, t.universe])),
)},d=document.documentElement,t;try{t=new URLSearchParams(location.search).get("theme");if(!Object.hasOwn(m,t))t=localStorage.getItem("${STORAGE_KEY}")}catch(e){}if(!t||!Object.hasOwn(m,t))t="${DEFAULT_THEME}";d.dataset.theme=t;d.dataset.universe=m[t]})()`;
