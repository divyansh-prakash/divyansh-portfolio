/** DPS monogram. Its colours follow the theme (see .site-logo in themes.css). */
const Logo = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 158 72"
    role="img"
    aria-label="DPS, Divyansh Prakash Sharma"
    className={`site-logo ${className}`}
  >
    <path className="logo-shadow" d="M22 9 H157 L141 71 H6Z" />
    <path className="logo-plate" d="M18 3 H151 L135 65 H2Z" />
    <g className="logo-letters" transform="translate(27 12) skewX(-14)">
      <path d="M5 5 H22 L32 15 V29 L22 39 H5Z" />
      <path d="M47 44 V5 H64 L73 13 V19 L64 27 H47" />
      <path d="M113 5 H96 L88 12 V15 L95 22 H106 L113 29 V32 L105 39 H87" />
    </g>
  </svg>
);

export default Logo;
