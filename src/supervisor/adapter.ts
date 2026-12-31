import type { HrReport } from "../game/state";
import type { ImportSummary } from "./types";

type UnknownRecord = Record<string, unknown>;
const isRecord = (value: unknown): value is UnknownRecord => typeof value === "object" && value !== null && !Array.isArray(value);
const isNumber = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);
const isString = (value: unknown): value is string => typeof value === "string";
const numberOrZero = (value: unknown) => isNumber(value) ? value : 0;
const stringOr = (value: unknown, fallback = "") => isString(value) ? value : fallback;

function fingerprint(value: unknown): string {
  const input = JSON.stringify(value);
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `OSE-IMPORT-${(hash >>> 0).toString(16).toUpperCase()}`;
}

function normalizeOne(value: unknown): HrReport | null {
  if (!isRecord(value)) return null;
  const indicators = isRecord(value.indicadores) ? value.indicadores : null;
  const missions = Array.isArray(value.missoes) ? value.missoes : [];
  const coreNumbers = [
    value.pessoasConhecidas, value.totalPessoas, value.respostasAlinhadas, value.totalConversas,
    value.codigosAprendidos, value.desafioPontos, value.desafioMaximo, value.desafioScore,
    value.pistasDescobertas, value.missoesConcluidas, value.totalMissoes, value.pistasTotal,
    value.objetosExplorados, value.totalObjetos, value.pontosEvento,
  ];
  if (!indicators || !coreNumbers.every((number) => isNumber(number) && number >= 0) || !Array.isArray(value.missoes)) return null;
  if (!["cultura", "conexoes", "colaboracao"].every((key) => isNumber(indicators[key]) && indicators[key] >= 0 && indicators[key] <= 100)) return null;
  if (numberOrZero(value.desafioScore) > 100) return null;

  const normalizedMissions = missions.filter(isRecord).map((mission) => ({
    id: stringOr(mission.id, "mission-unknown"),
    titulo: stringOr(mission.titulo, "Missão sem título"),
    tipo: mission.tipo === "secundaria" ? "secundaria" as const : "principal" as const,
    concluida: mission.concluida === true,
    progresso: stringOr(mission.progresso, "0/0"),
  }));
  const clues = Array.isArray(value.pistas) ? value.pistas.filter(isRecord).map((clue) => ({
    id: stringOr(clue.id), titulo: stringOr(clue.titulo, "Pista descoberta"),
    fonte: stringOr(clue.fonte, "Fonte não informada"), categoria: stringOr(clue.categoria, "geral"),
  })) : [];
  const objects = Array.isArray(value.objetos) ? value.objetos.filter(isRecord).map((object) => ({
    id: stringOr(object.id), titulo: stringOr(object.titulo, "Objeto explorado"),
  })) : [];
  const dialogueDecisions = Array.isArray(value.decisoesDialogo) ? value.decisoesDialogo.filter(isRecord).map((decision) => ({
    npcId: stringOr(decision.npcId, "pessoa"), choiceId: stringOr(decision.choiceId),
    escolha: stringOr(decision.escolha, "Resposta registrada"), feedback: stringOr(decision.feedback),
    correta: decision.correta === true, minutoDoDia: numberOrZero(decision.minutoDoDia),
  })) : [];
  const challengeDecisions = Array.isArray(value.decisoesDesafio) ? value.decisoesDesafio.filter(isRecord).map((decision) => ({
    rodadaId: stringOr(decision.rodadaId), contexto: stringOr(decision.contexto), choiceId: stringOr(decision.choiceId),
    escolha: stringOr(decision.escolha, "Decisão registrada"), pontos: numberOrZero(decision.pontos), feedback: stringOr(decision.feedback),
  })) : [];

  const report: HrReport = {
    schemaVersion: 1,
    reportId: stringOr(value.reportId) || fingerprint(value),
    participantLabel: stringOr(value.participantLabel).trim() || undefined,
    startedAt: isString(value.startedAt) ? value.startedAt : null,
    completedAt: isString(value.completedAt) ? value.completedAt : null,
    durationSeconds: isNumber(value.durationSeconds) ? Math.max(0, value.durationSeconds) : null,
    pessoasConhecidas: numberOrZero(value.pessoasConhecidas),
    totalPessoas: numberOrZero(value.totalPessoas),
    primeiraConversaAs: isString(value.primeiraConversaAs) ? value.primeiraConversaAs : null,
    respostasAlinhadas: numberOrZero(value.respostasAlinhadas),
    totalConversas: numberOrZero(value.totalConversas),
    codigosAprendidos: numberOrZero(value.codigosAprendidos),
    desafioPontos: numberOrZero(value.desafioPontos),
    desafioMaximo: numberOrZero(value.desafioMaximo),
    indicadores: {
      cultura: numberOrZero(indicators.cultura), conexoes: numberOrZero(indicators.conexoes), colaboracao: numberOrZero(indicators.colaboracao),
    },
    desafioScore: numberOrZero(value.desafioScore),
    pistasDescobertas: numberOrZero(value.pistasDescobertas),
    missoesConcluidas: numberOrZero(value.missoesConcluidas),
    totalMissoes: numberOrZero(value.totalMissoes),
    missoes: normalizedMissions,
    pistasTotal: numberOrZero(value.pistasTotal),
    pistas: clues,
    objetosExplorados: numberOrZero(value.objetosExplorados),
    totalObjetos: numberOrZero(value.totalObjetos),
    objetos: objects,
    eventoClienteResolvido: value.eventoClienteResolvido === true,
    decisaoEvento: isString(value.decisaoEvento) ? value.decisaoEvento : null,
    decisaoEventoTexto: isString(value.decisaoEventoTexto) ? value.decisaoEventoTexto : null,
    feedbackEvento: isString(value.feedbackEvento) ? value.feedbackEvento : null,
    pontosEvento: numberOrZero(value.pontosEvento),
    decisoesDialogo: dialogueDecisions,
    decisoesDesafio: challengeDecisions,
    modoDemonstracao: value.modoDemonstracao === true,
    fechamentoMes: isRecord(value.fechamentoMes) && value.fechamentoMes.schemaVersion === 1 && Array.isArray(value.fechamentoMes.attempts)
      ? {
          schemaVersion: 1 as const,
          completedAt: stringOr(value.fechamentoMes.completedAt),
          targetAcv: numberOrZero(value.fechamentoMes.targetAcv),
          bookedBefore: numberOrZero(value.fechamentoMes.bookedBefore),
          gapBefore: numberOrZero(value.fechamentoMes.gapBefore),
          closedValue: numberOrZero(value.fechamentoMes.closedValue),
          bookedAfter: numberOrZero(value.fechamentoMes.bookedAfter),
          targetHit: value.fechamentoMes.targetHit === true,
          connectionsAdded: Array.isArray(value.fechamentoMes.connectionsAdded) ? value.fechamentoMes.connectionsAdded.filter(isString) : [],
          questionCount: numberOrZero(value.fechamentoMes.questionCount),
          answeredCount: numberOrZero(value.fechamentoMes.answeredCount),
          attempts: value.fechamentoMes.attempts.filter(isRecord).map((attempt) => ({
            dayLabel: stringOr(attempt.dayLabel), accountId: stringOr(attempt.accountId), accountName: stringOr(attempt.accountName),
            sector: stringOr(attempt.sector), contractValue: numberOrZero(attempt.contractValue), choiceId: stringOr(attempt.choiceId),
            choiceText: stringOr(attempt.choiceText), status: attempt.status === "signed" || attempt.status === "validation" ? attempt.status : "pipeline" as const,
            closedValue: numberOrZero(attempt.closedValue), contactsUsed: Array.isArray(attempt.contactsUsed) ? attempt.contactsUsed.filter(isString) : [], feedback: stringOr(attempt.feedback),
            score: numberOrZero(attempt.score), maxScore: numberOrZero(attempt.maxScore),
            questionAnswers: Array.isArray(attempt.questionAnswers) ? attempt.questionAnswers.filter(isRecord).map((answer) => ({
              questionId: stringOr(answer.questionId), questionTitle: stringOr(answer.questionTitle), dimension: stringOr(answer.dimension),
              choiceId: stringOr(answer.choiceId), choiceText: stringOr(answer.choiceText), score: numberOrZero(answer.score),
              maxScore: numberOrZero(answer.maxScore), feedback: stringOr(answer.feedback),
            })) : [],
          })),
        }
      : undefined,
  };
  return report;
}

/** Aceita um relatório, uma lista ou o envelope { reports: [...] }. */
export function parseReportPayload(raw: string): ImportSummary {
  let parsed: unknown;
  try { parsed = JSON.parse(raw) as unknown; }
  catch { return { reports: [], errors: ["O conteúdo não é um JSON válido."] }; }
  const candidates = Array.isArray(parsed) ? parsed : isRecord(parsed) && Array.isArray(parsed.reports) ? parsed.reports : [parsed];
  if (candidates.length === 0) return { reports: [], errors: ["O arquivo não contém relatórios."] };
  const reports: HrReport[] = [];
  const errors: string[] = [];
  candidates.forEach((candidate, index) => {
    const report = normalizeOne(candidate);
    if (report) reports.push(report);
    else errors.push(`Registro ${index + 1}: formato incompatível. Exporte o JSON pela tela final de Os Estagiários.`);
  });
  return { reports, errors };
}

export function getReportLabel(report: HrReport): string {
  return report.participantLabel || `Sessão ${report.reportId.slice(-6).toUpperCase()}`;
}

export function getProgress(report: HrReport): number {
  return report.totalMissoes > 0 ? Math.round((report.missoesConcluidas / report.totalMissoes) * 100) : 0;
}

export function formatDuration(seconds: number | null): string {
  if (seconds === null || !Number.isFinite(seconds)) return "Não registrado";
  const mins = Math.floor(seconds / 60);
  const remaining = seconds % 60;
  return mins > 0 ? `${mins} min ${remaining} s` : `${remaining} s`;
}

export function formatDate(value: string | null): string {
  if (!value) return "Data não registrada";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Data não registrada" : date.toLocaleString("pt-BR");
}

export function safeCsvCell(value: unknown): string {
  let text = String(value ?? "");
  if (/^[=+@\-\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}
