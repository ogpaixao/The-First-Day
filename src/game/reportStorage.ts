import type { HrReport } from "./state";

export const REPORT_STORAGE_KEY = "os-estagiarios:supervisor-reports:v1";

function safeParse(value: string | null): unknown {
  if (!value) return [];
  try { return JSON.parse(value) as unknown; } catch { return []; }
}

export function readStoredReports(): HrReport[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = safeParse(window.localStorage.getItem(REPORT_STORAGE_KEY));
    return Array.isArray(parsed)
      ? parsed.filter((item): item is HrReport => !!item && typeof item === "object" && "pessoasConhecidas" in item && "reportId" in item && Array.isArray((item as HrReport).missoes))
      : [];
  } catch {
    return [];
  }
}

export function saveGameReport(report: HrReport): void {
  if (typeof window === "undefined") return;
  const current = readStoredReports();
  const next = [...current.filter((item) => item.reportId !== report.reportId), report].slice(-500);
  try { window.localStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify(next)); } catch {
    // O relatório ainda poderá ser baixado/copidado manualmente se o armazenamento estiver indisponível.
  }
}

export function saveImportedReports(reports: HrReport[]): HrReport[] {
  if (typeof window === "undefined") return reports;
  const current = readStoredReports();
  const byId = new Map<string, HrReport>();
  [...current, ...reports].forEach((report, index) => {
    const key = report.reportId || `legacy-${index}`;
    byId.set(key, report);
  });
  const merged = [...byId.values()].slice(-500);
  try { window.localStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify(merged)); } catch {
    // Mantém a sessão funcional em memória mesmo quando o navegador bloqueia o armazenamento.
  }
  return merged;
}
