import { memo, type ReactElement } from "react";
import { injectCss } from "./Avatar";
import { COLS, DECOR, MAP, PROPS, ROWS, TILE, type Decor, type Prop } from "./mapData";

const T = TILE;
const BOOKS = ["#FF4B4B", "#1CB0F6", "#FFC800", "#58CC02", "#CE82FF", "#FF9600", "#FF86D0", "#1899D6"];

injectCss(
  "art-css",
  `
@keyframes wv-glow{0%,100%{opacity:.72}50%{opacity:1}}
@keyframes wv-sway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}
@keyframes wv-shaft{from{transform:translateX(-12px);opacity:.7}to{transform:translateX(16px);opacity:1}}
@keyframes wv-mote{0%,100%{transform:translateY(0);opacity:.15}50%{transform:translateY(-16px);opacity:.85}}
@keyframes wv-steam{0%{transform:translateY(0);opacity:0}30%{opacity:.8}100%{transform:translateY(-10px);opacity:0}}
.wv-glow{animation:wv-glow 3.2s ease-in-out infinite}
.wv-sway{transform-box:fill-box;transform-origin:50% 100%;animation:wv-sway 4.5s ease-in-out infinite}
.wv-shaft{animation:wv-shaft 14s ease-in-out infinite alternate}
.wv-mote{animation:wv-mote 7s ease-in-out infinite}
.wv-steam{animation:wv-steam 3s ease-out infinite}
@media (prefers-reduced-motion:reduce){.wv-glow,.wv-sway,.wv-shaft,.wv-mote,.wv-steam{animation:none}}
`,
);

/** Tapetes, quadro branco e porta ficam no chão/parede (camada de base); o resto entra na ordenação por profundidade. */
export const isFlat = (kind: string) => kind === "rug" || kind === "board" || kind === "door";

/* ---------- enfeites de parede ---------- */

function Window({ d }: { d: Decor }) {
  const X = d.x * T + 6, Y = d.y * T + 7, W = d.w * T - 12, H = T - 22;
  const id = `clip-${d.x}-${d.y}`;
  return (
    <g>
      <rect x={X - 4} y={Y - 4} width={W + 8} height={H + 8} rx="12" fill="#fff" />
      <clipPath id={id}>
        <rect x={X} y={Y} width={W} height={H} rx="9" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={X} y={Y} width={W} height={H} fill="url(#sky)" />
        <ellipse cx={X + W * 0.3} cy={Y + 12} rx="16" ry="6" fill="#fff" opacity=".9" />
        <ellipse cx={X + W * 0.72} cy={Y + 18} rx="12" ry="5" fill="#fff" opacity=".8" />
        {[0, 1, 2, 3].map((k) => (
          <rect key={k} x={X + 6 + k * (W / 4)} y={Y + H - 12 - ((k * 7) % 12)} width={W / 4 - 8} height="30" rx="3" fill={k % 2 ? "#A9D3F5" : "#92C4EE"} />
        ))}
        <path d={`M${X + 10} ${Y + H} l16 -${H} h10 l-16 ${H}z`} fill="#fff" opacity=".45" />
      </g>
      <rect x={X + W / 2 - 1.5} y={Y} width="3" height={H} fill="#fff" />
    </g>
  );
}

function SideWindow({ d }: { d: Decor }) {
  const X = d.x * T + 14, Y = d.y * T + 10, W = T - 28, H = (d.h ?? 2) * T - 20;
  return (
    <g>
      <rect x={X - 3} y={Y - 3} width={W + 6} height={H + 6} rx="10" fill="#fff" />
      <rect x={X} y={Y} width={W} height={H} rx="8" fill="url(#sky)" />
      <rect x={X} y={Y + H / 2 - 1.5} width={W} height="3" fill="#fff" />
      <path d={`M${X + 4} ${Y + H - 4} l${W - 8} -${H * 0.6}`} stroke="#fff" strokeWidth="5" opacity=".4" strokeLinecap="round" />
    </g>
  );
}

function Sign({ d }: { d: Decor }) {
  const X = d.x * T + 4, Y = d.y * T + 10, W = d.w * T - 8;
  return (
    <g>
      <rect x={X} y={Y + 3} width={W} height="26" rx="9" fill="#58A700" />
      <rect x={X} y={Y} width={W} height="26" rx="9" fill="#58CC02" />
      <text x={X + W / 2} y={Y + 18} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff" fontFamily="DM Sans, system-ui, sans-serif" letterSpacing="1.2">
        {d.label}
      </text>
    </g>
  );
}

function Poster({ d }: { d: Decor }) {
  const X = d.x * T + 12, Y = d.y * T + 8, W = T - 24, H = T - 26;
  const pal = [["#FF86D0", "#FFC800", "#1CB0F6"], ["#58CC02", "#CE82FF", "#FF9600"], ["#1CB0F6", "#FF4B4B", "#FFC800"]][(d.variant ?? 0) % 3];
  return (
    <g>
      <rect x={X} y={Y} width={W} height={H} rx="6" fill="#fff" stroke="#E5C97A" strokeWidth="3" />
      <circle cx={X + W * 0.35} cy={Y + H * 0.38} r={W * 0.2} fill={pal[0]} />
      <rect x={X + W * 0.5} y={Y + H * 0.26} width={W * 0.32} height={H * 0.42} rx="4" fill={pal[1]} />
      <rect x={X + 6} y={Y + H - 11} width={W - 12} height="5" rx="2.5" fill={pal[2]} />
    </g>
  );
}

/** O Sino do fechamento: tradição da empresa que as conversas citam. */
function Bell({ d }: { d: Decor }) {
  const cx = d.x * T + 32, Y = d.y * T + 6;
  return (
    <g>
      <rect x={cx - 3} y={Y} width="6" height="9" rx="2" fill="#8E8E93" />
      <g className="wv-sway" style={{ transformOrigin: "50% 0" }}>
        <path d={`M${cx - 14} ${Y + 30} a14 14 0 0 1 28 0 v4 h-28z`} fill="#FFC800" />
        <rect x={cx - 17} y={Y + 32} width="34" height="5" rx="2.5" fill="#E5B400" />
        <circle cx={cx} cy={Y + 40} r="3" fill="#B38A00" />
      </g>
    </g>
  );
}

function Board({ p }: { p: Prop }) {
  const X = p.x * T, Y = p.y * T, W = p.w * T;
  return (
    <g>
      <rect x={X + 8} y={Y + 7} width={W - 16} height={T - 22} rx="7" fill="#fff" stroke="#C9D0E0" strokeWidth="3" />
      {[0, 1, 2, 3].map((k) => (
        <rect key={k} x={X + 20 + k * 38} y={Y + 15 + (k % 2) * 8} width="28" height="18" rx="3" fill={["#FFC800", "#FF86D0", "#7BD3FF", "#B6F27A"][k]} />
      ))}
    </g>
  );
}

function Door({ p }: { p: Prop }) {
  const X = p.x * T, Y = p.y * T;
  return (
    <g>
      <rect x={X + 6} y={Y + 24} width={T - 12} height={T - 26} rx="7" fill="#CFEAFF" stroke="#8FB4D8" strokeWidth="3" />
      <rect x={X + T / 2 - 1.5} y={Y + 24} width="3" height={T - 26} fill="#8FB4D8" />
      <rect x={X + 6} y={Y + 5} width={T - 12} height="16" rx="6" fill="#58A700" />
      <rect x={X + 6} y={Y + 3} width={T - 12} height="16" rx="6" fill="#58CC02" />
      <text x={X + T / 2} y={Y + 15} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff" fontFamily="DM Sans, system-ui, sans-serif" letterSpacing=".6">
        AURORA
      </text>
    </g>
  );
}

function Rug({ p }: { p: Prop }) {
  const X = p.x * T, Y = p.y * T + 4, W = p.w * T, H = p.h * T - 8;
  return (
    <g>
      <rect x={X} y={Y} width={W} height={H} rx="18" fill={p.color ?? "#DDF4FF"} />
      <rect x={X + 10} y={Y + 10} width={W - 20} height={H - 20} rx="12" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="2.5" strokeDasharray="7 7" />
    </g>
  );
}

/* ---------- camada de base: piso, paredes, luz ---------- */

export const Floor = memo(function Floor() {
  const floor: ReactElement[] = [];
  const walls: ReactElement[] = [];
  MAP.forEach((row, y) =>
    [...row].forEach((c, x) => {
      const X = x * T, Y = y * T;
      if (c !== "#") {
        const alt = (x + y) % 2 === 0;
        floor.push(<rect key={`f${x},${y}`} x={X} y={Y} width={T} height={T} fill={c === "r" ? (alt ? "#FFFFFF" : "#FFF1DA") : alt ? "#FFFFFF" : "#E8F3FF"} />);
        return;
      }
      const below = MAP[y + 1]?.[x];
      const face = below !== undefined && below !== "#";
      const left = x === 0, right = x === COLS - 1;
      walls.push(
        <g key={`w${x},${y}`}>
          <rect x={X} y={Y} width={T} height={T} fill={face ? "#FFF3D1" : "#FFD76A"} />
          {face && <rect x={X} y={Y + T - 9} width={T} height="9" fill="#F5C451" />}
          {left && <rect x={X + T - 8} y={Y} width="8" height={T} fill="#F5C451" />}
          {right && <rect x={X} y={Y} width="8" height={T} fill="#F5C451" />}
        </g>,
      );
      if (face) walls.push(<rect key={`s${x},${y}`} x={X} y={Y + T} width={T} height="16" fill="url(#shade)" />);
    }),
  );

  const windows = DECOR.filter((d) => d.kind === "window");
  const shafts = windows.map((d, i) => {
    const X = d.x * T + 10, W = d.w * T - 20;
    return (
      <g key={`sh${i}`} className="wv-shaft">
        <path d={`M${X} ${T} L${X + W} ${T} L${X + W + 170} ${T + 460} L${X + 170} ${T + 460}Z`} fill="url(#shaft)" />
      </g>
    );
  });
  const motes = Array.from({ length: 14 }, (_, i) => {
    const w = windows[i % windows.length];
    const cx = w.x * T + 20 + ((i * 47) % (w.w * T - 20)) + (i % 3) * 38;
    const cy = T + 90 + ((i * 71) % 360);
    return <circle key={`m${i}`} className="wv-mote" cx={cx} cy={cy} r={1.6 + (i % 3) * 0.6} fill="#fff" style={{ animationDelay: `${(i % 7) * 0.9}s`, animationDuration: `${6 + (i % 4)}s` }} />;
  });
  const flat = PROPS.filter((p) => isFlat(p.kind));

  return (
    <svg width={COLS * T} height={ROWS * T} style={{ position: "absolute", left: 0, top: 0, zIndex: 0 }} aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FD3FF" />
          <stop offset="1" stopColor="#E3F5FF" />
        </linearGradient>
        <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2a00" stopOpacity=".16" />
          <stop offset="1" stopColor="#3a2a00" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="shaft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {floor}
      {flat.filter((p) => p.kind === "rug").map((p, i) => <Rug key={`r${i}`} p={p} />)}
      {shafts}
      {walls}
      {DECOR.map((d, i) =>
        d.kind === "window" ? <Window key={i} d={d} /> : d.kind === "sideWindow" ? <SideWindow key={i} d={d} /> : d.kind === "sign" ? <Sign key={i} d={d} /> : d.kind === "poster" ? <Poster key={i} d={d} /> : <Bell key={i} d={d} />,
      )}
      {flat.filter((p) => p.kind === "board").map((p, i) => <Board key={`b${i}`} p={p} />)}
      {flat.filter((p) => p.kind === "door").map((p, i) => <Door key={`d${i}`} p={p} />)}
      {motes}
    </svg>
  );
});

/* ---------- móveis com frente, ordenados por profundidade ---------- */

function drawProp(p: Prop): ReactElement {
  const W = p.w * T, H = p.h * T;
  switch (p.kind) {
    case "desk":
      return (
        <g>
          <ellipse cx={W / 2} cy={H + 1} rx={W / 2 - 2} ry="5" fill="rgba(0,0,0,.10)" />
          {Array.from({ length: p.w }, (_, i) => (
            <g key={`c${i}`}>
              <rect x={i * T + 17} y="-12" width="30" height="24" rx="10" fill="#5B6B8C" />
              <rect x={i * T + 20} y="-8" width="24" height="15" rx="7" fill="#7283A6" />
            </g>
          ))}
          <rect x="2" y="8" width={W - 4} height="38" rx="9" fill="#F4DDB6" />
          <rect x="2" y="8" width={W - 4} height="7" rx="4" fill="#FFF0D4" />
          <rect x="2" y="44" width={W - 4} height="17" rx="7" fill="#DDBB8A" />
          <rect x={W / 4 - 7} y="50" width="14" height="3" rx="1.5" fill="#B48F5E" />
          <rect x={(3 * W) / 4 - 7} y="50" width="14" height="3" rx="1.5" fill="#B48F5E" />
          {Array.from({ length: p.w }, (_, i) => {
            const cx = i * T + 32;
            return (
              <g key={`m${i}`}>
                <rect x={cx - 5} y="14" width="10" height="14" fill="#8E99B3" />
                <rect x={cx - 19} y="-14" width="38" height="30" rx="5" fill="#2B3245" />
                <rect className="wv-glow" x={cx - 16} y="-11" width="32" height="22" rx="3" fill="#9ADCFF" />
                <rect x={cx - 12} y="-7" width="14" height="3" rx="1.5" fill="#fff" opacity=".85" />
                <rect x={cx - 12} y="-1" width="22" height="3" rx="1.5" fill="#fff" opacity=".6" />
                <rect x={cx - 12} y="5" width="9" height="3" rx="1.5" fill="#58CC02" />
                <rect x={cx - 13} y="30" width="26" height="8" rx="3" fill="#EEF1F8" />
                <circle cx={cx + 20} cy="33" r="3.5" fill="#fff" />
                {(p.x + i) % 2 === 0 ? <circle cx={cx - 22} cy="30" r="5" fill="#FF4B4B" /> : <rect x={cx - 26} y="26" width="12" height="9" rx="2" fill="#fff" stroke="#E1E5EE" />}
              </g>
            );
          })}
        </g>
      );
    case "plant":
      return (
        <g>
          <ellipse cx="32" cy="59" rx="17" ry="5" fill="rgba(0,0,0,.12)" />
          <g className="wv-sway">
            <ellipse cx="22" cy="22" rx="9" ry="22" fill="#46A302" transform="rotate(-24 22 38)" />
            <ellipse cx="42" cy="22" rx="9" ry="22" fill="#58CC02" transform="rotate(24 42 38)" />
            <ellipse cx="32" cy="12" rx="10" ry="26" fill="#6BE012" />
            <ellipse cx="32" cy="20" rx="3" ry="14" fill="#58CC02" opacity=".5" />
          </g>
          <path d="M20 40 h24 l-3 20 h-18z" fill="#FF9A62" />
          <rect x="18" y="38" width="28" height="7" rx="3.5" fill="#FFB27F" />
        </g>
      );
    case "sofa":
      return (
        <g>
          <ellipse cx={W / 2} cy={H} rx={W / 2 - 4} ry="5" fill="rgba(0,0,0,.12)" />
          <rect x="2" y="10" width={W - 4} height="34" rx="16" fill="#27A08A" />
          <rect x="10" y="26" width={W - 20} height="30" rx="12" fill="#35C9AE" />
          <rect x="-2" y="22" width="18" height="38" rx="9" fill="#2FB8A0" />
          <rect x={W - 16} y="22" width="18" height="38" rx="9" fill="#2FB8A0" />
          <path d={`M${W / 3} 30 v24 M${(2 * W) / 3} 30 v24`} stroke="#27A08A" strokeWidth="2" />
          <rect x="26" y="20" width="22" height="20" rx="8" fill="#FFC800" transform="rotate(-8 37 30)" />
        </g>
      );
    case "counter":
      return (
        <g>
          <ellipse cx={W / 2} cy={H} rx={W / 2} ry="5" fill="rgba(0,0,0,.12)" />
          <rect x="0" y="12" width={W} height="50" rx="14" fill="#fff" stroke="#E1E5EE" strokeWidth="2" />
          <rect x="0" y="12" width={W} height="16" rx="8" fill="#58CC02" />
          <text x={W / 2} y="50" textAnchor="middle" fontSize="15" fontWeight="800" fill="#58A700" fontFamily="DM Sans, system-ui, sans-serif" letterSpacing="2">
            VÉRTICE
          </text>
          <rect x={W - 72} y="-8" width="42" height="28" rx="5" fill="#2B3245" />
          <rect className="wv-glow" x={W - 69} y="-5" width="36" height="20" rx="3" fill="#9ADCFF" />
          <path d="M30 12 a11 11 0 0 1 22 0z" fill="#FFC800" />
          <rect x="27" y="11" width="28" height="4" rx="2" fill="#E5B400" />
        </g>
      );
    case "shelf":
      return (
        <g>
          <ellipse cx={W / 2} cy={H} rx={W / 2 - 2} ry="5" fill="rgba(0,0,0,.12)" />
          <rect x="2" y="-30" width={W - 4} height="90" rx="8" fill="#B9825A" />
          <rect x="7" y="-25" width={W - 14} height="80" rx="4" fill="#8B5E3C" />
          {[-23, 3, 29].map((ry, r) => (
            <g key={r}>
              {Array.from({ length: 7 }, (_, k) => {
                const h = 15 + ((k * 7 + r * 3) % 9);
                const bw = (W - 20) / 7;
                return <rect key={k} x={10 + k * bw} y={ry + 22 - h} width={bw - 2} height={h} rx="2" fill={BOOKS[(k + r * 3) % BOOKS.length]} />;
              })}
              <rect x="7" y={ry + 22} width={W - 14} height="4" fill="#B9825A" />
            </g>
          ))}
        </g>
      );
    case "cooler":
      return (
        <g>
          <ellipse cx="32" cy="59" rx="15" ry="4.5" fill="rgba(0,0,0,.12)" />
          <rect x="19" y="10" width="26" height="48" rx="8" fill="#F4F7FC" stroke="#DDE3EF" strokeWidth="2" />
          <rect x="19" y="10" width="26" height="12" rx="6" fill="#1CB0F6" />
          <rect x="22" y="-18" width="20" height="30" rx="10" fill="#BFE6FF" stroke="#8FD0F7" strokeWidth="2" />
          <rect x="24" y="-6" width="16" height="16" rx="6" fill="#7FCBFA" opacity=".8" />
          <rect x="27" y="30" width="10" height="6" rx="3" fill="#1CB0F6" />
          <rect x="27" y="40" width="10" height="10" rx="3" fill="#fff" stroke="#DDE3EF" />
        </g>
      );
    case "printer":
      return (
        <g>
          <ellipse cx="32" cy="59" rx="22" ry="4.5" fill="rgba(0,0,0,.12)" />
          <rect x="14" y="40" width="36" height="20" rx="4" fill="#8E99B3" />
          <rect x="14" y="10" width="36" height="18" rx="3" fill="#fff" stroke="#D5DBE8" />
          <rect x="8" y="22" width="48" height="26" rx="7" fill="#EEF1F8" stroke="#D5DBE8" strokeWidth="2" />
          <rect x="16" y="28" width="22" height="5" rx="2" fill="#B9C1D3" />
          <circle className="wv-glow" cx="46" cy="31" r="3" fill="#58CC02" />
        </g>
      );
    case "vending":
      return (
        <g>
          <ellipse cx="32" cy="60" rx="24" ry="5" fill="rgba(0,0,0,.14)" />
          <rect x="6" y="-24" width="52" height="84" rx="10" fill="#E8F0EC" stroke="#B8C9C2" strokeWidth="2" />
          <rect x="10" y="-18" width="44" height="22" rx="6" fill="#244A45" />
          <text x="32" y="-4" textAnchor="middle" fontSize="8" fontWeight="900" fill="#F6D49A" fontFamily="DM Sans, system-ui, sans-serif" letterSpacing="1">CAFÉ</text>
          <rect x="12" y="9" width="40" height="29" rx="5" fill="#D4E5DE" stroke="#B8C9C2" />
          <path d="M22 17 h13 v12 h-13z M35 20 h4 a4 4 0 0 1 0 8 h-4" fill="#FFFDF8" stroke="#A5B9B0" strokeWidth="1.5" strokeLinejoin="round" />
          <path className="wv-steam" d="M25 13 q-3 -4 0 -7 M31 13 q-3 -4 0 -7" fill="none" stroke="#8B9F98" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="16" y="43" width="32" height="10" rx="4" fill="#315F54" />
          <circle cx="22" cy="48" r="2" fill="#F6D49A" /><circle cx="32" cy="48" r="2" fill="#F6D49A" /><circle cx="42" cy="48" r="2" fill="#F6D49A" />
        </g>
      );
    case "table":
      return (
        <g>
          <ellipse cx="32" cy="55" rx="22" ry="5" fill="rgba(0,0,0,.12)" />
          <rect x="26" y="34" width="12" height="22" rx="4" fill="#C98A5B" />
          <ellipse cx="32" cy="32" rx="26" ry="14" fill="#F4DDB6" />
          <ellipse cx="32" cy="30" rx="26" ry="13" fill="#FFF0D4" />
          <rect x="24" y="22" width="12" height="10" rx="3" fill="#FF4B4B" />
          <path className="wv-steam" d="M28 18 q-3 -5 0 -9 q3 -4 0 -8" fill="none" stroke="#C7CEDB" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    default:
      return <g />;
  }
}

/** Cada móvel é um SVG do tamanho do seu tile; o z-index pela borda de baixo faz as pessoas passarem atrás e na frente. */
export const PropSprite = memo(function PropSprite({ p }: { p: Prop }) {
  return (
    <svg
      width={p.w * T}
      height={p.h * T}
      style={{ position: "absolute", left: p.x * T, top: p.y * T, overflow: "visible", zIndex: (p.y + p.h) * 10, pointerEvents: "none" }}
      aria-hidden="true"
    >
      {drawProp(p)}
    </svg>
  );
});
