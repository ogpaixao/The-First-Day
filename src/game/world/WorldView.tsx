import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { NpcInfo, PlayerAvatarId } from "../types";
import { Avatar, injectCss, type Dir } from "./Avatar";
import { Floor, PropSprite, isFlat } from "./art";
import WorldOfficeDetails from "./WorldOfficeDetails";
import { INTERACTIVE_OBJECTS } from "../experience";
import { COLS, DECOR, EXTRAS, PLACEMENTS, PROPS, ROWS, SPAWN, TILE, buildBlocked } from "./mapData";
import { findPath, neighbors4, type Pt } from "./pathfinding";

/** Tiles por segundo. 3 = ritmo calmo (~0,33 s por tile). */
const SPEED = 3;

const DELTA: Record<Dir, Pt> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};
const KEYS: Record<string, Dir> = {
  ArrowUp: "up", w: "up", W: "up",
  ArrowDown: "down", s: "down", S: "down",
  ArrowLeft: "left", a: "left", A: "left",
  ArrowRight: "right", d: "right", D: "right",
};

injectCss(
  "wv-css",
  `
@keyframes wv-ripple{from{transform:scale(.4);opacity:.9}to{transform:scale(1.5);opacity:0}}
@keyframes wv-hop{0%{transform:translateY(0) scale(1,1)}30%{transform:translateY(-12px) scale(.94,1.06)}60%{transform:translateY(0) scale(1.06,.94)}100%{transform:none}}
@keyframes wv-tagpop{from{opacity:0;transform:translateY(6px) scale(.8)}}
.wv-ripple{position:absolute;z-index:1;width:${TILE}px;height:${TILE}px;border-radius:50%;border:4px solid #58CC02;pointer-events:none;animation:wv-ripple .6s ease-out forwards}
.wv-hop{animation:wv-hop .5s cubic-bezier(.34,1.56,.64,1)}
.wv-tag-wrap{position:absolute;left:50%;top:-6px;transform-origin:50% 100%;pointer-events:none;z-index:60}
.wv-tag{display:block;padding:3px 10px;border-radius:8px;background:#1CB0F6;box-shadow:0 3px 0 #1899D6;color:#fff;font:800 12px "DM Sans",system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;animation:wv-tagpop .28s cubic-bezier(.34,1.56,0,1) both}
.wv-object-hint{display:flex;align-items:center;gap:6px;padding:5px 9px;border:1px solid rgba(255,255,255,.85);border-radius:999px;background:#fff;color:#455a70;box-shadow:0 5px 16px rgba(27,42,61,.18);font:800 10px "DM Sans",system-ui,sans-serif;letter-spacing:.01em;white-space:nowrap;animation:wv-tagpop .28s cubic-bezier(.34,1.56,0,1) both}.wv-object-hint i{display:grid;place-items:center;width:17px;height:17px;border-radius:50%;background:#e9f4ed;color:#168768;font-style:normal}.wv-object-hint.done{color:#6c7c8b;background:#f8fbfa}.wv-object-hint.done i{background:#168768;color:#fff}
@media (prefers-reduced-motion:reduce){.wv-hop,.wv-tag{animation:none}}
`,
);

const inBounds = (x: number, y: number) => x >= 0 && y >= 0 && x < COLS && y < ROWS;
const dirOf = (dx: number, dy: number): Dir =>
  Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up";

/** Luz do dia: manhã fria, meio-dia neutro, fim de tarde quente. */
function tintFor(minutes: number): string {
  const h = 9 + minutes / 60;
  if (h < 11) return "rgba(180,205,255,0.10)";
  if (h < 15) return "rgba(255,255,255,0)";
  if (h < 17) return "rgba(255,200,120,0.12)";
  return "rgba(255,140,70,0.20)";
}

export interface WorldViewProps {
  /** Quais pessoas aparecem no mundo (posição vem do mapData). */
  npcs: NpcInfo[];
  /** Chamado com o id da pessoa ou objeto (ex.: "julia", "sala-aurora") ao chegar perto. */
  onInteract: (id: string) => void;
  playerLook?: PlayerAvatarId;
  /** true enquanto um sheet está aberto: o jogador para. */
  paused?: boolean;
  /** Minutos desde 09:00, controla a luz do cenário. */
  minutes?: number;
  /** Sobe a câmera para as pessoas ficarem acima do sheet de conversa. */
  focusUp?: boolean;
  /** Mostra a etiqueta com o nome de quem está falando. */
  speakerId?: string | null;
  /** Pistas descobertas: atualiza os marcadores dos objetos interativos. */
  knownClueIds?: string[];
}

export default function WorldView({ npcs, onInteract, playerLook = "p1", paused = false, minutes = 0, focusUp = false, speakerId = null, knownClueIds = [] }: WorldViewProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const extraRefs = useRef<(HTMLDivElement | null)[]>([]);
  const npcRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [view, setView] = useState({ w: 360, h: 640 });
  const [facing, setFacing] = useState<Dir>("up");
  const [walking, setWalking] = useState(false);
  const [ripple, setRipple] = useState<{ x: number; y: number; k: number } | null>(null);

  const visibleNpcs = useMemo(() => npcs.filter((n) => PLACEMENTS[n.id]), [npcs]);
  const blocked = useMemo(() => buildBlocked(visibleNpcs.map((n) => n.id)), [visibleNpcs]);
  const interactables = useMemo(() => {
    const m = new Map<string, string>();
    visibleNpcs.forEach((n) => m.set(`${PLACEMENTS[n.id].x},${PLACEMENTS[n.id].y}`, n.id));
    PROPS.forEach((p) => {
      if (!p.id) return;
      for (let y = p.y; y < p.y + p.h; y++) for (let x = p.x; x < p.x + p.w; x++) m.set(`${x},${y}`, p.id);
    });
    // O sino é um adereço de parede, mas recebe um ponto de interação no tile abaixo dele.
    DECOR.filter((d) => d.kind === "bell").forEach((d) => m.set(`${d.x},${d.y}`, "closing-bell"));
    return m;
  }, [visibleNpcs]);

  // Zoom responsivo: celular vertical vê ~9 tiles de largura, desktop ~16; sempre >= 7 linhas.
  const tilePx = useMemo(() => {
    const cols = view.w < 500 ? 9 : view.w < 900 ? 12 : 16;
    return Math.max(36, Math.min(96, view.w / cols, view.h / 7));
  }, [view]);
  const scale = tilePx / TILE;

  // Estado de jogo mutável (fora do React para não re-renderizar a 60 fps).
  const st = useRef({
    x: SPAWN.x,
    y: SPAWN.y,
    path: [] as Pt[],
    pending: null as { id: string; tile: Pt } | null,
    facing: "up" as Dir,
    walking: false,
    held: null as Dir | null,
    cam: { x: 0, y: 0, init: false },
    extras: EXTRAS.map((e) => ({ x: e.route[0].x, y: e.route[0].y, i: 1, dir: 1, wait: 0 })),
  });
  const live = useRef({ paused, blocked, interactables, onInteract, scale, view, focusUp });
  useEffect(() => {
    live.current = { paused, blocked, interactables, onInteract, scale, view, focusUp };
  });

  /** A pessoa dá um pulinho ao ser abordada e a conversa abre. */
  const fire = useCallback((id: string) => {
    const el = npcRefs.current[id];
    if (el) {
      el.classList.remove("wv-hop");
      void el.offsetWidth;
      el.classList.add("wv-hop");
    }
    live.current.onInteract(id);
  }, []);

  const setFace = useCallback((d: Dir) => {
    if (st.current.facing !== d) {
      st.current.facing = d;
      setFacing(d);
    }
  }, []);
  const setWalk = useCallback((w: boolean) => {
    if (st.current.walking !== w) {
      st.current.walking = w;
      setWalking(w);
    }
  }, []);

  const planTo = useCallback((goals: Pt[], pending: { id: string; tile: Pt } | null) => {
    const s = st.current;
    const inFlight = s.path.length ? [s.path[0]] : []; // termina o tile em curso antes de virar
    const start = inFlight[0] ?? { x: Math.round(s.x), y: Math.round(s.y) };
    const p = findPath(live.current.blocked, start, goals);
    if (!p) return false;
    s.path = [...inFlight, ...p];
    s.pending = pending;
    return true;
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    const L = live.current;
    if (L.paused || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const cam = st.current.cam;
    const tx = Math.floor((e.clientX - rect.left - cam.x) / L.scale / TILE);
    const ty = Math.floor((e.clientY - rect.top - cam.y) / L.scale / TILE);
    if (!inBounds(tx, ty)) return;
    setRipple({ x: tx, y: ty, k: Date.now() });
    const id = L.interactables.get(`${tx},${ty}`);
    if (id) {
      const goals = neighbors4({ x: tx, y: ty }).filter((p) => inBounds(p.x, p.y) && !L.blocked[p.y][p.x]);
      planTo(goals, { id, tile: { x: tx, y: ty } });
    } else if (!L.blocked[ty][tx]) {
      planTo([{ x: tx, y: ty }], null);
    }
  };

  // Observa o tamanho do contêiner.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setView({ w: Math.round(width), h: Math.round(height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Teclado: setas/WASD andam, Enter/Espaço/E interagem com quem está ao lado.
  useEffect(() => {
    const interactAdjacent = () => {
      const s = st.current, L = live.current;
      if (L.paused || s.path.length) return;
      const cx = Math.round(s.x), cy = Math.round(s.y);
      const order: Dir[] = [s.facing, "up", "right", "down", "left"];
      for (const d of order) {
        const id = L.interactables.get(`${cx + DELTA[d].x},${cy + DELTA[d].y}`);
        if (id) {
          setFace(d);
          fire(id);
          return;
        }
      }
    };
    const down = (e: KeyboardEvent) => {
      if (live.current.paused) return;
      const d = KEYS[e.key];
      if (d) {
        st.current.held = d;
        e.preventDefault();
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "BUTTON" || tag === "INPUT" || tag === "TEXTAREA" || tag === "A") return;
      if (e.key === "Enter" || e.key === " " || e.key === "e" || e.key === "E") interactAdjacent();
    };
    const up = (e: KeyboardEvent) => {
      const d = KEYS[e.key];
      if (d && st.current.held === d) st.current.held = null;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [setFace, fire]);

  // Loop principal: movimento do jogador, figurantes e câmera.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = st.current, L = live.current;

      if (L.paused) {
        s.pending = null;
        s.held = null;
        if (s.path.length > 1) s.path.length = 1; // termina o tile atual e para
      } else if (s.path.length === 0 && s.held) {
        const d = DELTA[s.held];
        const nx = Math.round(s.x) + d.x, ny = Math.round(s.y) + d.y;
        setFace(s.held);
        if (inBounds(nx, ny) && !L.blocked[ny][nx]) s.path = [{ x: nx, y: ny }];
      }

      if (s.path.length) {
        const t = s.path[0];
        const dx = t.x - s.x, dy = t.y - s.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 1e-6) {
          s.path.shift();
        } else {
          setFace(dirOf(dx, dy));
          setWalk(true);
          const step = SPEED * dt;
          if (step >= dist) {
            s.x = t.x;
            s.y = t.y;
            s.path.shift();
          } else {
            s.x += (dx / dist) * step;
            s.y += (dy / dist) * step;
          }
        }
      } else {
        setWalk(false);
        if (s.pending && !L.paused) {
          const { id, tile } = s.pending;
          s.pending = null;
          setFace(dirOf(tile.x - s.x, tile.y - s.y));
          fire(id);
        }
      }

      const px = s.x * TILE, py = s.y * TILE;
      if (playerRef.current) {
        playerRef.current.style.transform = `translate3d(${px}px,${py}px,0)`;
        playerRef.current.style.zIndex = String(Math.floor((s.y + 1) * 10) + 5);
      }

      // Figurantes: ping-pong entre waypoints, com pausa.
      EXTRAS.forEach((e, i) => {
        const x = s.extras[i];
        let moving = false;
        if (x.wait > 0) {
          x.wait -= dt * 1000;
        } else {
          const t = e.route[x.i];
          const dx = t.x - x.x, dy = t.y - x.y;
          const dist = Math.hypot(dx, dy);
          const step = e.speed * dt;
          if (step >= dist) {
            x.x = t.x;
            x.y = t.y;
            x.wait = e.pauseMs;
            let n = x.i + x.dir;
            if (n < 0 || n >= e.route.length) {
              x.dir *= -1;
              n = x.i + x.dir;
            }
            x.i = n;
          } else {
            x.x += (dx / dist) * step;
            x.y += (dy / dist) * step;
            moving = true;
          }
        }
        const el = extraRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${x.x * TILE}px,${x.y * TILE}px,0)`;
          el.style.zIndex = String(Math.floor((x.y + 1) * 10) + 5);
          el.classList.toggle("av-walking", moving);
        }
      });

      // Câmera: segue o jogador, limitada às bordas (ou centraliza se o mundo for menor que a tela).
      const { w, h } = L.view;
      const sc = L.scale;
      const worldW = COLS * TILE * sc, worldH = ROWS * TILE * sc;
      let tx = w / 2 - (px + TILE / 2) * sc;
      let ty = h / 2 - (py + TILE / 2) * sc - (L.focusUp ? h * 0.17 : 0);
      tx = worldW <= w ? (w - worldW) / 2 : Math.min(0, Math.max(w - worldW, tx));
      ty = worldH <= h ? (h - worldH) / 2 : Math.min(0, Math.max(h - worldH, ty));
      const c = s.cam;
      if (!c.init) {
        c.x = tx;
        c.y = ty;
        c.init = true;
      } else {
        const k = Math.min(1, dt * 6);
        c.x += (tx - c.x) * k;
        c.y += (ty - c.y) * k;
      }
      if (worldRef.current) worldRef.current.style.transform = `translate3d(${c.x}px,${c.y}px,0) scale(${sc})`;

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [setFace, setWalk, fire]);

  const cell: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: TILE, height: TILE };

  return (
    <div
      ref={wrapRef}
      onPointerDown={onPointerDown}
      role="application"
      aria-label="Escritório. Toque no chão para andar, ou use as setas."
      style={{ position: "absolute", inset: 0, overflow: "hidden", touchAction: "none", userSelect: "none", background: "#E9EDF5" }}
    >
      <div
        ref={worldRef}
        style={{ position: "absolute", left: 0, top: 0, width: COLS * TILE, height: ROWS * TILE, transformOrigin: "0 0", willChange: "transform" }}
      >
        <Floor />
        <WorldOfficeDetails />
        {PROPS.filter((p) => !isFlat(p.kind)).map((p, i) => (
          <PropSprite key={i} p={p} />
        ))}
        {[
          ...PROPS.filter((p) => p.id && INTERACTIVE_OBJECTS[p.id]).map((p) => ({ id: p.id as string, x: p.x, y: p.y, w: p.w, board: p.kind === "board" })),
          ...DECOR.filter((d) => d.kind === "bell").map((d) => ({ id: "closing-bell", x: d.x, y: d.y, w: d.w, board: false })),
        ].map((p) => {
          const item = INTERACTIVE_OBJECTS[p.id];
          const discovered = knownClueIds.includes(item.clueId);
          return (
            <div
              key={`hint-${p.id}`}
              className="wv-object-marker"
              style={{ position: "absolute", left: (p.x + p.w / 2) * TILE, top: (p.y + (p.board ? 0.78 : 0.05)) * TILE, zIndex: 180, pointerEvents: "none", transform: `translate(-50%,-100%) scale(${1 / scale})`, transformOrigin: "50% 100%" }}
            >
              <span className={`wv-object-hint${discovered ? " done" : ""}`}><i>{discovered ? "✓" : "!"}</i>{discovered ? "Consultado" : item.title}</span>
            </div>
          );
        })}
        {ripple && <div key={ripple.k} className="wv-ripple" style={{ left: ripple.x * TILE, top: ripple.y * TILE }} />}
        {visibleNpcs.map((n) => {
          const p = PLACEMENTS[n.id];
          return (
            <div key={n.id} style={{ ...cell, zIndex: (p.y + 1) * 10 + 5, transform: `translate3d(${p.x * TILE}px,${p.y * TILE}px,0)` }}>
              <div
                ref={(el) => {
                  npcRefs.current[n.id] = el;
                }}
              >
                <Avatar id={n.id} />
              </div>
              {speakerId === n.id && (
                <div className="wv-tag-wrap" style={{ transform: `translate(-50%, -100%) scale(${1 / scale})` }}>
                  <span className="wv-tag">{n.name}</span>
                </div>
              )}
            </div>
          );
        })}
        {EXTRAS.map((e, i) => (
          <div
            key={e.id}
            ref={(el) => {
              extraRefs.current[i] = el;
            }}
            style={cell}
          >
            <Avatar id={e.look} />
          </div>
        ))}
        <div ref={playerRef} style={cell}>
          <Avatar id={playerLook} facing={facing} walking={walking} />
        </div>
      </div>
      <div
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", background: tintFor(minutes), transition: "background-color 2s ease", mixBlendMode: "multiply" }}
      />
    </div>
  );
}
