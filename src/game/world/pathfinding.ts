export interface Pt { x: number; y: number }

const DIRS: Pt[] = [
  { x: 0, y: -1 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
];

export function neighbors4(p: Pt): Pt[] {
  return DIRS.map((d) => ({ x: p.x + d.x, y: p.y + d.y }));
}

/**
 * BFS em grade, 4 direções. `blocked[y][x] = true` bloqueia a passagem.
 * Retorna os passos (sem a origem) até o objetivo mais próximo, [] se já
 * está em um objetivo, ou null se nenhum objetivo é alcançável.
 */
export function findPath(blocked: boolean[][], start: Pt, goals: Pt[]): Pt[] | null {
  const rows = blocked.length;
  const cols = blocked[0].length;
  const startKey = start.y * cols + start.x;
  const goalSet = new Set(goals.map((g) => g.y * cols + g.x));
  if (goalSet.has(startKey)) return [];

  const prev = new Map<number, number>();
  const seen = new Set<number>([startKey]);
  const queue: Pt[] = [start];

  for (let i = 0; i < queue.length; i++) {
    const cur = queue[i];
    for (const d of DIRS) {
      const nx = cur.x + d.x;
      const ny = cur.y + d.y;
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
      const k = ny * cols + nx;
      if (seen.has(k) || blocked[ny][nx]) continue;
      seen.add(k);
      prev.set(k, cur.y * cols + cur.x);
      if (goalSet.has(k)) {
        const path: Pt[] = [];
        let c: number | undefined = k;
        while (c !== undefined && c !== startKey) {
          path.push({ x: c % cols, y: Math.floor(c / cols) });
          c = prev.get(c);
        }
        return path.reverse();
      }
      queue.push({ x: nx, y: ny });
    }
  }
  return null;
}
