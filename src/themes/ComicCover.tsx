"use client";
import { PointerEvent, useRef } from "react";

/*
 * An original character, "The Architect": a front end developer who builds a
 * city out of browser windows. Colours come from the active theme.
 */

const rays = Array.from({ length: 18 }, (_, i) => {
  const point = (deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return `${(230 + Math.cos(rad) * 620).toFixed(1)} ${(330 + Math.sin(rad) * 620).toFixed(1)}`;
  };
  return `M230 330 L${point(i * 20)} L${point(i * 20 + 10)}Z`;
}).join("");

const BrowserWindow = ({
  x,
  y,
  w,
  h,
  fill,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
}) => (
  <g transform={`translate(${x} ${y})`} stroke="var(--line)" strokeWidth="4">
    <rect width={w} height={h} rx="5" fill={fill} />
    <path d={`M0 18H${w}`} />
    <g fill="var(--line)" stroke="none">
      <circle cx="11" cy="9.5" r="3" />
      <circle cx="21" cy="9.5" r="3" />
      <circle cx="31" cy="9.5" r="3" />
      <rect x="12" y="29" width={w * 0.45} height="6" opacity="0.55" />
      <rect x="12" y="42" width={w * 0.66} height="6" opacity="0.3" />
    </g>
  </g>
);

const Limb = ({ d, color }: { d: string; color: string }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke="var(--line)" strokeWidth="42" />
    <path d={d} stroke={color} strokeWidth="33" />
  </g>
);

const Architect = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {/* Long coat, caught by the wind */}
    <path
      d="M176 248 C130 300 112 380 38 442 L74 446 L58 484 L112 466 L122 504 C160 480 190 440 214 410 C240 440 262 470 300 486 L298 452 L330 450 C286 400 274 310 256 248Z"
      fill="var(--cover-coat)"
      stroke="var(--line)"
      strokeWidth="5"
    />
    <path
      d="M168 300 C150 370 128 420 88 456 M262 330 C274 390 288 420 306 442"
      fill="none"
      stroke="var(--line)"
      strokeWidth="4"
      opacity="0.55"
    />
    {/* Legs and boots */}
    <Limb d="M200 372 L178 440 L168 500" color="var(--cover-suit)" />
    <Limb d="M232 372 L258 438 L266 500" color="var(--cover-suit)" />
    <path
      d="M147 474 L189 482 L186 526 L128 526 C128 512 140 506 146 504Z M247 482 L288 474 L291 504 C300 506 310 512 310 526 L250 526Z"
      fill="var(--cover-accent)"
      stroke="var(--line)"
      strokeWidth="5"
    />
    {/* Torso */}
    <path
      d="M166 246 C186 234 246 234 266 246 C268 290 254 330 250 378 L182 378 C178 330 164 290 166 246Z"
      fill="var(--cover-suit)"
      stroke="var(--line)"
      strokeWidth="5"
    />
    <path
      d="M181 352 L251 352 L250 374 L182 374Z"
      fill="var(--cover-accent)"
      stroke="var(--line)"
      strokeWidth="4"
    />
    {/* Angle-bracket emblem */}
    <path
      d="M203 272 L186 291 L203 310 M229 272 L246 291 L229 310"
      fill="none"
      stroke="var(--cover-accent)"
      strokeWidth="8"
    />
    {/* Arm on hip */}
    <Limb d="M172 262 L122 312 L172 352" color="var(--cover-coat)" />
    <circle
      cx="176"
      cy="354"
      r="15"
      fill="var(--cover-skin)"
      stroke="var(--line)"
      strokeWidth="5"
    />
    {/* Raised arm */}
    <Limb d="M260 262 L314 250 L338 200" color="var(--cover-coat)" />
    <circle
      cx="342"
      cy="184"
      r="16"
      fill="var(--cover-skin)"
      stroke="var(--line)"
      strokeWidth="5"
    />
    {/* Head */}
    <path
      d="M202 218 H230 V246 C222 254 210 254 202 246Z"
      fill="var(--cover-skin)"
      stroke="var(--line)"
      strokeWidth="5"
    />
    <path
      d="M188 172 C188 148 244 148 244 172 V200 C244 216 228 230 216 230 C204 230 188 216 188 200Z"
      fill="var(--cover-skin)"
      stroke="var(--line)"
      strokeWidth="5"
    />
    <path
      d="M184 186 C176 150 196 134 222 138 C250 132 262 156 249 186 C246 172 238 166 226 168 C212 170 196 166 184 186Z"
      fill="var(--line)"
      stroke="var(--line)"
      strokeWidth="4"
    />
    <path
      d="M206 216 Q218 222 229 213"
      fill="none"
      stroke="var(--line)"
      strokeWidth="4"
    />
    {/* Drafting glasses */}
    <path
      d="M190 184 H213 V199 H194Z M219 184 H243 L239 199 H219Z"
      fill="var(--cover-accent)"
      stroke="var(--line)"
      strokeWidth="4"
    />
    <path d="M213 189 H219" stroke="var(--line)" strokeWidth="4" />
  </g>
);

const ComicCover = () => {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    ref.current?.style.setProperty("--px", x.toFixed(3));
    ref.current?.style.setProperty("--py", y.toFixed(3));
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--px", "0");
    ref.current?.style.setProperty("--py", "0");
  };

  return (
    <div
      ref={ref}
      className="comic-cover comic-only"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <svg
        viewBox="0 0 440 620"
        role="img"
        aria-label="Comic cover: Divyansh as The Architect, standing on a city of browser windows and lifting the next one into place"
      >
        <defs>
          <pattern
            id="cover-dots"
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <circle cx="6" cy="6" r="3" fill="var(--cover-dots)" />
          </pattern>
          <linearGradient id="cover-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.3" stopColor="#000" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <mask id="cover-mask">
            <rect width="440" height="620" fill="url(#cover-fade)" />
          </mask>
        </defs>

        <rect width="440" height="620" fill="var(--cover-sky)" />
        <path className="layer-far" d={rays} fill="var(--cover-rays)" />
        <rect
          width="440"
          height="620"
          fill="url(#cover-dots)"
          mask="url(#cover-mask)"
        />

        <g className="layer-far">
          <g className="cover-night">
            <circle
              cx="92"
              cy="196"
              r="42"
              fill="#fff3cf"
              stroke="var(--line)"
              strokeWidth="4"
            />
          </g>
          <g className="cover-cosmos" stroke="var(--line)" strokeWidth="4">
            <circle cx="88" cy="206" r="36" fill="#ff8a4c" />
            <ellipse
              cx="88"
              cy="206"
              rx="62"
              ry="13"
              fill="none"
              stroke="#f3e6ff"
              strokeWidth="7"
              transform="rotate(-20 88 206)"
            />
            <circle cx="392" cy="330" r="17" fill="#36e8cb" />
          </g>
        </g>

        <g className="layer-mid">
          <BrowserWindow
            x={-24}
            y={492}
            w={150}
            h={160}
            fill="var(--cover-b)"
          />
          <BrowserWindow
            x={318}
            y={470}
            w={150}
            h={180}
            fill="var(--cover-c)"
          />
          <BrowserWindow x={98} y={528} w={240} h={130} fill="var(--cover-a)" />
        </g>

        <g className="layer-near">
          <Architect />
          <g transform="rotate(-7 344 146)">
            <BrowserWindow
              x={284}
              y={112}
              w={124}
              h={64}
              fill="var(--cover-a)"
            />
          </g>
        </g>

        {/* Masthead */}
        <text
          x="220"
          y="76"
          textAnchor="middle"
          className="cover-title"
          textLength="396"
          lengthAdjust="spacingAndGlyphs"
        >
          DIVYANSH
        </text>
        <g transform="rotate(-3 90 118)">
          <rect
            x="20"
            y="96"
            width="166"
            height="32"
            fill="var(--caption)"
            stroke="var(--line)"
            strokeWidth="4"
          />
          <text x="103" y="118" textAnchor="middle" className="cover-caption">
            is The Architect
          </text>
        </g>

        {/* Cover lines */}
        <g transform="rotate(-9 366 412)">
          <path
            d="M366 340 L381 366 L409 353 L409 383 L439 388 L418 411 L438 435 L408 441 L408 471 L381 458 L366 484 L351 458 L323 471 L323 441 L293 435 L314 411 L293 388 L323 383 L323 353 L351 366Z"
            fill="var(--caption)"
            stroke="var(--line)"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <text textAnchor="middle" className="cover-caption">
            <tspan x="366" y="399">
              3 Chrome
            </tspan>
            <tspan x="366" y="417">
              extensions
            </tspan>
            <tspan x="366" y="435">
              inside!
            </tspan>
          </text>
        </g>
        <g>
          <rect
            x="14"
            y="572"
            width="412"
            height="34"
            fill="var(--panel)"
            stroke="var(--line)"
            strokeWidth="4"
          />
          <text
            x="220"
            y="595"
            textAnchor="middle"
            className="cover-caption cover-strip"
          >
            Almost six years of Angular, React and TypeScript
          </text>
        </g>
      </svg>
    </div>
  );
};

export default ComicCover;
