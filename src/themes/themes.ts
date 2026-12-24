/**
 * Every look the site can wear. To add one:
 *  1. add an entry here,
 *  2. add its colours in themes.css under [data-theme="<id>"].
 * The universe picks the layout and wording: "comic" is the printed comic,
 * "cinema" is the superhero film.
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
    name: "Comic Book",
    blurb: "Bright ink on fresh paper",
    sfx: "Shipped!",
    swatch: ["#d8f2fc", "#c9005b", "#ffe500"],
  },
  {
    id: "blockbuster",
    universe: "cinema",
    name: "Blockbuster",
    blurb: "A superhero film, starring me",
    sfx: "The Architect",
    swatch: ["#0a1822", "#ff6a2b", "#58c7f3"],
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
 * A link such as /?theme=blockbuster opens the site in that theme.
 */
export const themeBootScript = `(function(){var m=${JSON.stringify(
  Object.fromEntries(themes.map((t) => [t.id, t.universe])),
)},d=document.documentElement,t;try{t=new URLSearchParams(location.search).get("theme");if(!Object.hasOwn(m,t))t=localStorage.getItem("${STORAGE_KEY}")}catch(e){}if(!t||!Object.hasOwn(m,t))t="${DEFAULT_THEME}";d.dataset.theme=t;d.dataset.universe=m[t]})()`;
