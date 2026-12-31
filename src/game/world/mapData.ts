import type { Pt } from "./pathfinding";

/** Tamanho base de um tile em px (o zoom real é calculado pela largura da tela). */
export const TILE = 64;

/**
 * '#' parede | 'o' piso do open space | 'r' piso da recepção.
 * A passagem entre as zonas é o vão de 2 tiles na linha 7.
 */
export const MAP: string[] = [
  "##################",
  "#oooooooooooooooo#",
  "#oooooooooooooooo#",
  "#oooooooooooooooo#",
  "#oooooooooooooooo#",
  "#oooooooooooooooo#",
  "#oooooooooooooooo#",
  "########oo########",
  "#rrrrrrrrrrrrrrrr#",
  "#rrrrrrrrrrrrrrrr#",
  "#rrrrrrrrrrrrrrrr#",
  "#rrrrrrrrrrrrrrrr#",
  "##################",
];
export const COLS = MAP[0].length;
export const ROWS = MAP.length;

export const SPAWN: Pt = { x: 8, y: 11 };

export type PropKind = "desk" | "plant" | "sofa" | "counter" | "rug" | "door" | "board" | "shelf" | "cooler" | "printer" | "vending" | "table";
export interface Prop { kind: PropKind; x: number; y: number; w: number; h: number; blocks: boolean; id?: string; color?: string }

export const PROPS: Prop[] = [
  // Open space
  ...[3, 7, 11].flatMap((x) => [3, 5].map((y) => ({ kind: "desk" as const, x, y, w: 2, h: 1, blocks: true }))),
  { kind: "rug", x: 4, y: 4, w: 10, h: 1, blocks: false, color: "#EEE8FF" },
  { kind: "shelf", id: "manual-shelf", x: 7, y: 1, w: 2, h: 1, blocks: true },
  { kind: "cooler", id: "water-cooler", x: 12, y: 1, w: 1, h: 1, blocks: true },
  { kind: "printer", id: "review-printer", x: 13, y: 1, w: 1, h: 1, blocks: true },
  { kind: "plant", x: 1, y: 1, w: 1, h: 1, blocks: true },
  { kind: "plant", x: 16, y: 1, w: 1, h: 1, blocks: true },
  { kind: "plant", x: 1, y: 6, w: 1, h: 1, blocks: true },
  { kind: "plant", x: 16, y: 6, w: 1, h: 1, blocks: true },
  // Recepção
  { kind: "rug", x: 6, y: 9, w: 5, h: 3, blocks: false, color: "#DDF4FF" },
  { kind: "sofa", x: 2, y: 10, w: 3, h: 1, blocks: true },
  { kind: "table", x: 3, y: 11, w: 1, h: 1, blocks: true },
  { kind: "counter", x: 11, y: 8, w: 4, h: 1, blocks: true },
  { kind: "vending", id: "coffee-machine", x: 16, y: 8, w: 1, h: 1, blocks: true },
  { kind: "plant", x: 1, y: 8, w: 1, h: 1, blocks: true },
  { kind: "plant", x: 16, y: 11, w: 1, h: 1, blocks: true },
  // Parede (não bloqueiam; a porta é interagível: o jogo decide o que fazer com o id)
  { kind: "board", id: "briefing-board", x: 4, y: 0, w: 3, h: 1, blocks: false },
  { kind: "door", id: "sala-aurora", x: 15, y: 0, w: 1, h: 1, blocks: true },
];

/** Enfeites de parede (janelas, placas, quadros, o Sino do fechamento). */
export type DecorKind = "window" | "sideWindow" | "sign" | "poster" | "bell";
export interface Decor { kind: DecorKind; x: number; y: number; w: number; h?: number; label?: string; variant?: number }
export const DECOR: Decor[] = [
  { kind: "poster", x: 1, y: 0, w: 1, variant: 0 },
  { kind: "window", x: 2, y: 0, w: 2 },
  { kind: "window", x: 7, y: 0, w: 2 },
  { kind: "sign", x: 9, y: 0, w: 2, label: "OPEN SPACE" },
  { kind: "bell", x: 11, y: 0, w: 1 },
  { kind: "window", x: 12, y: 0, w: 2 },
  { kind: "poster", x: 14, y: 0, w: 1, variant: 1 },
  { kind: "poster", x: 16, y: 0, w: 1, variant: 2 },
  { kind: "sign", x: 11, y: 7, w: 2, label: "RECEPÇÃO" },
  { kind: "poster", x: 3, y: 7, w: 1, variant: 2 },
  { kind: "sideWindow", x: 0, y: 1, w: 1, h: 2 },
  { kind: "sideWindow", x: 0, y: 4, w: 1, h: 2 },
  { kind: "sideWindow", x: 0, y: 9, w: 1, h: 2 },
  { kind: "sideWindow", x: 17, y: 1, w: 1, h: 2 },
  { kind: "sideWindow", x: 17, y: 4, w: 1, h: 2 },
  { kind: "sideWindow", x: 17, y: 9, w: 1, h: 2 },
];

/** Onde cada pessoa fica. Só aparecem as que vierem na prop `npcs` do WorldView. */
export const PLACEMENTS: Record<string, Pt> = {
  bia: { x: 12, y: 9 },
  marcelo: { x: 15, y: 10 },
  marcos: { x: 3, y: 1 },
  julia: { x: 5, y: 4 },
  teo: { x: 6, y: 2 },
  rafa: { x: 9, y: 4 },
  dani: { x: 13, y: 4 },
  nando: { x: 10, y: 2 },
  sofia: { x: 15, y: 4 },
};

/** Figurantes que só passeiam (ping-pong entre waypoints) para o cenário parecer vivo. */
export interface Extra { id: string; look: string; route: Pt[]; speed: number; pauseMs: number }
export const EXTRAS: Extra[] = [
  { id: "x1", look: "x1", route: [{ x: 2, y: 6 }, { x: 14, y: 6 }], speed: 1.4, pauseMs: 2500 },
  { id: "x2", look: "x2", route: [{ x: 5, y: 11 }, { x: 9, y: 11 }], speed: 1.2, pauseMs: 3500 },
];

/** Grade de bloqueio: paredes + props sólidos + pessoas presentes. */
export function buildBlocked(npcIds: string[]): boolean[][] {
  const grid = MAP.map((row) => [...row].map((c) => c === "#"));
  for (const p of PROPS) {
    if (!p.blocks) continue;
    for (let y = p.y; y < p.y + p.h; y++) for (let x = p.x; x < p.x + p.w; x++) grid[y][x] = true;
  }
  for (const id of npcIds) {
    const p = PLACEMENTS[id];
    if (p) grid[p.y][p.x] = true;
  }
  return grid;
}
