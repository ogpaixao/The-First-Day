/** Minutos desde as 09:00 para "HH:MM". */
export function fmtClock(minutes: number): string {
  const t = 9 * 60 + Math.floor(minutes);
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
