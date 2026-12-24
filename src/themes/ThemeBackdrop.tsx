// Fixed artwork behind the page. CSS shows the scene for the active theme.

// Deterministic, so the server and the browser draw the same city and stars.
const noise = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return Math.round((v - Math.floor(v)) * 1000) / 1000;
};

const towers = Array.from({ length: 19 }, (_, i) => ({
  x: i * 80 - 20,
  width: 62 + Math.round(noise(i) * 34),
  height: 90 + Math.round(noise(i + 40) * 200),
}));

const stars = Array.from({ length: 90 }, (_, i) => ({
  x: Math.round(noise(i + 7) * 1440),
  y: Math.round(noise(i + 300) * 900),
  r: 0.8 + noise(i + 600) * 1.8,
}));

const ThemeBackdrop = () => (
  <div className="theme-backdrop comic-only" aria-hidden="true">
    <div className="scene-press" />

    <svg
      className="scene-night"
      viewBox="0 0 1440 320"
      preserveAspectRatio="xMidYMax slice"
    >
      {towers.map((t, i) => (
        <g key={t.x}>
          <rect
            x={t.x}
            y={320 - t.height}
            width={t.width}
            height={t.height}
            fill="#0d1233"
          />
          {Array.from({ length: Math.floor(t.height / 26) }, (_, row) =>
            [0, 1, 2].map((col) =>
              noise(i * 50 + row * 3 + col) > 0.72 ? (
                <rect
                  key={`${row}-${col}`}
                  x={t.x + 12 + col * 17}
                  y={320 - t.height + 14 + row * 26}
                  width="8"
                  height="12"
                  fill="#ffb020"
                  opacity="0.3"
                />
              ) : null,
            ),
          )}
        </g>
      ))}
    </svg>

    <svg
      className="scene-cosmos"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
    >
      {stars.map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill="#f3e6ff"
          opacity="0.35"
        />
      ))}
      <circle cx="1370" cy="790" r="210" fill="#4a1a78" />
      <path
        d="M1170 850 A210 210 0 0 0 1440 988 L1440 900 A260 260 0 0 1 1170 740Z"
        fill="#38115f"
      />
      <ellipse
        cx="1370"
        cy="790"
        rx="330"
        ry="62"
        fill="none"
        stroke="#ff8a4c"
        strokeWidth="10"
        opacity="0.55"
        transform="rotate(-18 1370 790)"
      />
      <circle cx="70" cy="190" r="64" fill="#1d6f78" opacity="0.7" />
    </svg>
  </div>
);

export default ThemeBackdrop;
