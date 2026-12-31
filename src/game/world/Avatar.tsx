import type { Expression, RenderAvatar } from "../types";

export type Dir = "up" | "down" | "left" | "right";
type HairStyle = "short" | "curly" | "long" | "bun" | "buzz" | "hijab";

export interface Look {
  skin: string;
  hair: string;
  style: HairStyle;
  shirt: string;
  pants: string;
  glasses?: boolean;
  badge?: boolean;
}

/** p1-p4 = avatares do jogador | demais ids = NPCs e figurantes. */
export const LOOKS: Record<string, Look> = {
  p1: { skin: "#8D5524", hair: "#1B1B1B", style: "curly", shirt: "#58CC02", pants: "#2B3A55", badge: true },
  p2: { skin: "#F1C27D", hair: "#5A3825", style: "long", shirt: "#1CB0F6", pants: "#2B3A55", glasses: true, badge: true },
  p3: { skin: "#C68642", hair: "#FF86D0", style: "hijab", shirt: "#FF9600", pants: "#3B3B4F", badge: true },
  p4: { skin: "#FFDFC4", hair: "#B5651D", style: "short", shirt: "#CE82FF", pants: "#2B3A55", glasses: true, badge: true },
  bia: { skin: "#C68642", hair: "#2A1A12", style: "long", shirt: "#FF4B4B", pants: "#3B3B4F" },
  marcelo: { skin: "#F1C27D", hair: "#6B6B6B", style: "buzz", shirt: "#8E8E93", pants: "#2B2F3A", glasses: true },
  marcos: { skin: "#8D5524", hair: "#1B1B1B", style: "short", shirt: "#1899D6", pants: "#2B2F3A" },
  julia: { skin: "#E0AC69", hair: "#3A2417", style: "bun", shirt: "#FFC800", pants: "#3B3B4F" },
  rafa: { skin: "#FFDFC4", hair: "#7A4B24", style: "curly", shirt: "#CE82FF", pants: "#4A4F63" },
  teo: { skin: "#C68642", hair: "#1B1B1B", style: "short", shirt: "#58CC02", pants: "#2B2F3A", glasses: true },
  dani: { skin: "#F1C27D", hair: "#1B1B1B", style: "long", shirt: "#2B2F3A", pants: "#2B2F3A" },
  nando: { skin: "#E0AC69", hair: "#2A1A12", style: "short", shirt: "#4A4F63", pants: "#3B3B4F" },
  sofia: { skin: "#8D5524", hair: "#1B1B1B", style: "curly", shirt: "#FF86D0", pants: "#3B3B4F", glasses: true },
  cida: { skin: "#C68642", hair: "#9A9A9A", style: "bun", shirt: "#FF9600", pants: "#3B3B4F" },
  helena: { skin: "#FFDFC4", hair: "#C0C0C0", style: "short", shirt: "#23262F", pants: "#23262F" },
  x1: { skin: "#E0AC69", hair: "#3A2417", style: "short", shirt: "#B8C1D6", pants: "#4A4F63" },
  x2: { skin: "#8D5524", hair: "#2A1A12", style: "curly", shirt: "#9ADBF7", pants: "#4A4F63" },
};

export function injectCss(id: string, css: string): void {
  if (typeof document === "undefined" || document.getElementById(id)) return;
  const el = document.createElement("style");
  el.id = id;
  el.textContent = css;
  document.head.appendChild(el);
}

injectCss(
  "av-css",
  `
.av{overflow:visible;display:block}
.av-armL,.av-armR{transform-box:fill-box;transform-origin:50% 6%}
.av-legL,.av-legR{transform-box:fill-box;transform-origin:50% 0}
.av-idle .av-body{animation:av-breathe 3.4s ease-in-out infinite}
.av-walking .av-body{animation:av-bob .33s ease-in-out infinite}
.av-walking .av-legL{animation:av-stepA .66s ease-in-out infinite}
.av-walking .av-legR{animation:av-stepB .66s ease-in-out infinite}
.av-walking .av-armL{animation:av-swingA .66s ease-in-out infinite}
.av-walking .av-armR{animation:av-swingB .66s ease-in-out infinite}
@keyframes av-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.2px)}}
@keyframes av-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.6px)}}
@keyframes av-stepA{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(16deg)}}
@keyframes av-stepB{0%,100%{transform:rotate(16deg)}50%{transform:rotate(-16deg)}}
@keyframes av-swingA{0%,100%{transform:rotate(18deg)}50%{transform:rotate(-18deg)}}
@keyframes av-swingB{0%,100%{transform:rotate(-18deg)}50%{transform:rotate(18deg)}}
@media (prefers-reduced-motion:reduce){.av *{animation:none!important}}
`,
);

const INK = "#23262F";

function Hair({ style, color, back }: { style: HairStyle; color: string; back: boolean }) {
  const cap = "M19.6 21 a12.4 12.4 0 0 1 24.8 0 c-3 -5 -8 -7.2 -12.4 -7.2 s-9.4 2.2 -12.4 7.2z";
  if (back) {
    return (
      <g fill={color}>
        <circle cx="32" cy="20" r={style === "hijab" ? 14 : 12.6} />
        {style === "hijab" && <path d="M19 27 q13 16 26 0 l2 12 q-15 9 -30 0z" />}
        {style === "bun" && <circle cx="32" cy="6.6" r="5" />}
        {style === "long" && <rect x="19.5" y="18" width="25" height="18" rx="8" />}
      </g>
    );
  }
  switch (style) {
    case "hijab":
      return (
        <g fill={color}>
          <path fillRule="evenodd" d="M18 20 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0z M22.8 21.5 a9.2 10.2 0 1 0 18.4 0 a9.2 10.2 0 1 0 -18.4 0z" />
          <path d="M19 27 q13 16 26 0 l2 12 q-15 9 -30 0z" />
        </g>
      );
    case "curly":
      return (
        <g fill={color}>
          <circle cx="21.5" cy="15" r="6" />
          <circle cx="27" cy="10" r="6.4" />
          <circle cx="35" cy="10" r="6.4" />
          <circle cx="42.5" cy="15" r="6" />
          <circle cx="32" cy="12" r="7" />
        </g>
      );
    case "long":
      return (
        <g fill={color}>
          <path d={cap} />
          <rect x="19" y="18" width="5.2" height="17" rx="2.6" />
          <rect x="39.8" y="18" width="5.2" height="17" rx="2.6" />
        </g>
      );
    case "bun":
      return (
        <g fill={color}>
          <circle cx="32" cy="6.6" r="5" />
          <path d={cap} />
        </g>
      );
    case "buzz":
      return <path d="M20.4 19 a11.6 11.6 0 0 1 23.2 0 c-3 -3 -7 -4.2 -11.6 -4.2 s-8.6 1.2 -11.6 4.2z" fill={color} opacity=".85" />;
    default:
      return <path d={cap} fill={color} />;
  }
}

function Mouth({ expression, x }: { expression: Expression; x: number }) {
  const line = { fill: "none", stroke: INK, strokeWidth: 1.7, strokeLinecap: "round" as const };
  if (expression === "happy") return <path d={`M${x - 3.6} 25.6 q3.6 4.8 7.2 0`} {...line} />;
  if (expression === "surprised") return <ellipse cx={x} cy="27" rx="1.9" ry="2.4" fill={INK} />;
  if (expression === "awkward") return <path d={`M${x - 3.4} 27 q1.7 -2.2 3.4 0 t3.4 0`} {...line} />;
  return <path d={`M${x - 2.6} 26.6 h5.2`} {...line} />;
}

export interface AvatarProps {
  id: string;
  mode?: "full" | "bust";
  size?: number;
  facing?: Dir;
  walking?: boolean;
  expression?: Expression;
}

export function Avatar({ id, mode = "full", size = 64, facing = "down", walking = false, expression = "neutral" }: AvatarProps) {
  const L = LOOKS[id] ?? LOOKS.x1;
  const back = facing === "up";
  const dx = facing === "left" ? -2.6 : facing === "right" ? 2.6 : 0;
  const bust = mode === "bust";

  return (
    <svg
      viewBox={bust ? "10 2 44 44" : "0 0 64 64"}
      width={size}
      height={size}
      className={`av ${walking ? "av-walking" : "av-idle"}`}
      aria-hidden="true"
    >
      {!bust && <ellipse cx="32" cy="60" rx="14" ry="3.6" fill="rgba(0,0,0,.16)" />}
      <g className="av-body">
        {!bust && (
          <>
            <g className="av-legL">
              <rect x="24" y="46" width="7" height="10" rx="3" fill={L.pants} />
              <rect x="23.4" y="54" width="8.2" height="4.6" rx="2.2" fill={INK} />
            </g>
            <g className="av-legR">
              <rect x="33" y="46" width="7" height="10" rx="3" fill={L.pants} />
              <rect x="32.4" y="54" width="8.2" height="4.6" rx="2.2" fill={INK} />
            </g>
          </>
        )}
        <g className="av-armL">
          <rect x="15.5" y="31" width="6.4" height="14" rx="3.2" fill={L.shirt} />
          <circle cx="18.7" cy="46" r="3.1" fill={L.skin} />
        </g>
        <g className="av-armR">
          <rect x="42.1" y="31" width="6.4" height="14" rx="3.2" fill={L.shirt} />
          <circle cx="45.3" cy="46" r="3.1" fill={L.skin} />
        </g>
        <rect x="20.5" y="29.5" width="23" height="19" rx="8" fill={L.shirt} />
        {L.badge && !back && (
          <>
            <path d="M32 30 v6.5" stroke="#fff" strokeWidth="1.2" />
            <rect x="29.4" y="36" width="5.2" height="6.2" rx="1.3" fill="#fff" stroke="#C7CEDB" strokeWidth=".7" />
          </>
        )}
        <circle cx="32" cy="20" r="12" fill={L.skin} />
        <Hair style={L.style} color={L.hair} back={back} />
        {!back && (
          <g>
            <ellipse cx={24.4 + dx} cy="25.2" rx="3" ry="2" fill="#FF6B6B" opacity=".22" />
            <ellipse cx={39.6 + dx} cy="25.2" rx="3" ry="2" fill="#FF6B6B" opacity=".22" />
            <circle cx={27.6 + dx} cy="21" r="1.75" fill={INK} />
            <circle cx={36.4 + dx} cy="21" r="1.75" fill={INK} />
            {L.glasses && (
              <g fill="none" stroke={INK} strokeWidth="1">
                <circle cx={27.6 + dx} cy="21" r="3.7" />
                <circle cx={36.4 + dx} cy="21" r="3.7" />
                <path d={`M${31.3 + dx} 21 h1.4`} />
              </g>
            )}
            <Mouth expression={expression} x={32 + dx * 0.6} />
          </g>
        )}
      </g>
    </svg>
  );
}

/** Para a UI (diálogo, diário, escolha de avatar): troque o avatarFallback por este. */
export const renderAvatar: RenderAvatar = (npcId, expression, size) => (
  <Avatar id={npcId} mode="bust" size={size} expression={expression} />
);
