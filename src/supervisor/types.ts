import type { HrReport } from "../game/state";

/** O dashboard consome o relatório real emitido pelo jogo; não inventa competências. */
export type GameReport = HrReport;

export interface ImportSummary {
  reports: GameReport[];
  errors: string[];
}
