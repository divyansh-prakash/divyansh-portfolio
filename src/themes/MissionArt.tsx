import { ReactNode } from "react";

// One original film still per project, drawn from what the project does.
const INK = "#050c12";
const FAR = "#17303d";

const scenes: Record<number, ReactNode> = {
  // Campaign management: a control tower, every floor lit and in step
  1: (
    <>
      <path
        d="M0 170 L60 120 L120 150 L200 110 V200 H0Z M280 110 L350 146 L400 126 V200 H280Z"
        fill={FAR}
      />
      <path
        d="M176 200 L186 40 H214 L224 200Z M168 40 L176 26 H224 L232 40 L222 54 H178Z M198 26 V4 H202 V26Z"
        fill={INK}
      />
      {[66, 82, 98, 114, 130, 146, 162].map((y) => (
        <path
          key={y}
          d={`M190 ${y} H210`}
          stroke="#ffb27a"
          strokeWidth="4"
          strokeDasharray="5 2.5"
        />
      ))}
      <path
        d="M176 40 L0 6 V44Z M224 40 L400 6 V44Z"
        fill="#ffd2a3"
        opacity="0.28"
      />
    </>
  ),
  // Campaign planning: a route charted between stars
  2: (
    <>
      <path
        d="M0 200 V160 L90 132 L170 162 L262 120 L400 166 V200Z"
        fill={INK}
      />
      <path
        d="M44 96 L112 50 L176 88 L236 34 L306 74 L364 28"
        fill="none"
        stroke="#ffd2a3"
        strokeWidth="2"
      />
      <path
        d="M112 50 L128 118 L176 88 L250 112 L306 74"
        fill="none"
        stroke="#58c7f3"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      {[
        [44, 96],
        [112, 50],
        [176, 88],
        [236, 34],
        [306, 74],
        [364, 28],
        [128, 118],
        [250, 112],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" fill="#fff3e2" />
      ))}
    </>
  ),
  // Display platform extension: a new module docking into a huge machine
  3: (
    <>
      <path
        d="M400 0 V200 H214 L236 176 V136 H200 V78 H236 V40 L206 0Z"
        fill={INK}
      />
      <path
        d="M262 24 H376 M262 176 H376 M282 60 H350 M282 140 H330"
        stroke="#58c7f3"
        strokeWidth="3"
        opacity="0.7"
      />
      <path
        d="M66 82 H150 V132 H66 L48 118 V96Z"
        fill="#0d202b"
        stroke="#ffb27a"
        strokeWidth="3"
      />
      <path d="M84 98 H128 M84 112 H114" stroke="#ffb27a" strokeWidth="4" />
      <path
        d="M156 107 H196"
        stroke="#fff3e2"
        strokeWidth="5"
        strokeDasharray="8 5"
      />
      <path d="M44 107 L0 92 V122Z" fill="#ff6a2b" />
    </>
  ),
  // Search and social platforms: one crossing, two different cities
  4: (
    <>
      <path d="M0 200 V70 H30 V40 H62 V84 H92 V200Z" fill={INK} />
      <path
        d="M400 200 V96 L376 60 L352 96 V52 L330 22 L308 52 V200Z"
        fill={INK}
      />
      <path d="M92 116 H308" stroke={INK} strokeWidth="9" />
      <path
        d="M92 114 Q200 40 308 114"
        fill="none"
        stroke={INK}
        strokeWidth="4"
      />
      {[128, 164, 200, 236, 272].map((x) => (
        <path
          key={x}
          d={`M${x} 116 V${78 + Math.abs(x - 200) * 0.28}`}
          stroke={INK}
          strokeWidth="2"
        />
      ))}
      <path
        d="M92 110 H308"
        stroke="#ffb27a"
        strokeWidth="2.5"
        strokeDasharray="12 9"
      />
    </>
  ),
  // Video ad preview: a beam of light and the picture it throws
  5: (
    <>
      <path d="M78 118 L262 22 V150Z" fill="#ffd2a3" opacity="0.42" />
      <path
        d="M262 18 H372 V154 H262Z"
        fill="#0d202b"
        stroke="#fff3e2"
        strokeWidth="4"
      />
      <path d="M300 62 L340 86 L300 110Z" fill="#ff6a2b" />
      <path d="M276 140 H330" stroke="#ffb27a" strokeWidth="5" />
      <path d="M276 140 H358" stroke="#ffb27a" strokeWidth="5" opacity="0.3" />
      <path
        d="M0 200 V176 H400 V200Z M24 100 H72 L80 110 V130 L72 140 H24Z M40 140 L26 178 H34 L48 144 L62 178 H70 L56 140Z"
        fill={INK}
      />
    </>
  ),
  // Enterprise and government: a fortress being raised taller
  6: (
    <>
      <path d="M0 200 L70 110 L130 160 L300 96 L400 170 V200Z" fill={FAR} />
      <path d="M96 200 V104 H304 V200Z M84 104 L200 48 L316 104Z" fill={INK} />
      {[122, 154, 186, 218, 250, 282].map((x) => (
        <path
          key={x}
          d={`M${x - 4} 118 V192`}
          stroke="#ffb27a"
          strokeWidth="6"
          opacity="0.8"
        />
      ))}
      <path
        d="M150 36 L200 12 L250 36"
        fill="none"
        stroke="#fff3e2"
        strokeWidth="5"
      />
      <path d="M172 48 V34 M228 48 V34" stroke="#58c7f3" strokeWidth="2.5" />
    </>
  ),
};

const MissionArt = ({ id }: { id: number }) => (
  <svg
    className="mission-art cinema-only"
    viewBox="0 0 400 200"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <defs>
      <radialGradient
        id={`mission-${id}`}
        cx={id % 2 ? "50%" : "68%"}
        cy="62%"
        r="75%"
      >
        <stop stopColor="#ffd2a3" />
        <stop offset="0.22" stopColor="#ff7a35" />
        <stop offset="0.6" stopColor="#6d2d1c" />
        <stop offset="1" stopColor="#0e2634" />
      </radialGradient>
    </defs>
    <rect width="400" height="200" fill={`url(#mission-${id})`} />
    {scenes[id]}
  </svg>
);

export default MissionArt;
