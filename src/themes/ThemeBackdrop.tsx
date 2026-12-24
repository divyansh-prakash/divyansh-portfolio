/** Fixed artwork behind the page. CSS shows the scene for the active theme. */
const ThemeBackdrop = () => (
  <div className="theme-backdrop" aria-hidden="true">
    <div className="scene-press comic-only" />
    <div className="scene-cinema cinema-only" />
  </div>
);

export default ThemeBackdrop;
