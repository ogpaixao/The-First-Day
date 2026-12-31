import { CHALLENGE, CONVERSATIONS, NPCS, TEASERS } from "./content";
import { fmtClock } from "./format";
import { CLIENT_EVENT_AT, CLIENT_EVENT_CHOICES, CLUES, NPC_CLUE_REWARDS, countCompletedMissions, getMissions, scoreClientEvent, INTERACTIVE_OBJECTS } from "./experience";
import type { DaySummary, DiaryEntry, PlayerAvatarId, Stat } from "./types";
import type { MonthCloseReport } from "./monthClose";

/** Minutos desde as 09:00. */
export const MEETING_AT = 300; // 14:00: a reunião é liberada
export const FORCE_AT = 510; // 17:30: a reunião começa sozinha
export const DAY_END = 540; // 18:00
/** Minutos de jogo que passam por segundo real enquanto o jogador explora. */
export const DRIFT = 1;

export type Phase = "start" | "play" | "challenge" | "end";
export type ToastIcon = "check" | "lock" | "bell";

export interface GameState {
  phase: Phase;
  avatar: PlayerAvatarId;
  minutes: number;
  met: string[];
  diary: DiaryEntry[];
  stats: Record<Stat, number>;
  active: { npcId: string; done: boolean } | null;
  meetingOpen: boolean;
  round: number;
  points: number[];
  firstContactAt: number | null;
  answers: Record<string, boolean>;
  /** Pistas coletadas em conversas e objetos do escritório. */
  clues: string[];
  /** Objetos observados ao menos uma vez; usado para progresso de exploração. */
  usedObjects: string[];
  activeObject: string | null;
  eventActive: boolean;
  eventResolved: boolean;
  eventChoice: string | null;
  eventScore: number;
  /** Metadados mínimos da sessão para identificar e auditar o relatório exportado. */
  sessionId: string;
  participantLabel: string;
  startedAt: string | null;
  completedAt: string | null;
  dialogueDecisions: { npcId: string; choiceId: string; choiceText: string; feedback: string; correct: boolean; atMinutes: number }[];
  challengeDecisions: { roundId: string; roundPrompt: string; choiceId: string; choiceText: string; points: number; feedback: string }[];
  toast: { msg: string; icon: ToastIcon; k: number; on: boolean } | null;
}

export type Action =
  | { type: "START"; avatar: PlayerAvatarId; participantLabel?: string }
  | { type: "TICK"; dt: number }
  | { type: "TALK"; id: string }
  | { type: "ANSWER"; choiceId: string }
  | { type: "CLOSE" }
  | { type: "DOOR" }
  | { type: "OBJECT"; id: string }
  | { type: "OBJECT_COLLECT" }
  | { type: "OBJECT_CLOSE" }
  | { type: "CLIENT_EVENT_RESOLVE"; choiceId: string }
  | { type: "CLIENT_EVENT_CLOSE" }
  | { type: "PICK"; choiceId: string }
  | { type: "NEXT" }
  | { type: "TOAST_OFF" }
  | { type: "RESET" };

export const initialState: GameState = {
  phase: "start",
  avatar: "p1",
  minutes: 0,
  met: [],
  diary: [],
  stats: { cultura: 0, conexoes: 0, colaboracao: 0 },
  active: null,
  meetingOpen: false,
  round: 0,
  points: [],
  firstContactAt: null,
  answers: {},
  clues: [],
  usedObjects: [],
  activeObject: null,
  eventActive: false,
  eventResolved: false,
  eventChoice: null,
  eventScore: 0,
  sessionId: "",
  participantLabel: "",
  startedAt: null,
  completedAt: null,
  dialogueDecisions: [],
  challengeDecisions: [],
  toast: null,
};

const mkToast = (s: GameState, msg: string, icon: ToastIcon): GameState["toast"] => ({ msg, icon, k: (s.toast?.k ?? 0) + 1, on: true });

function reduceGameState(s: GameState, a: Action): GameState {
  switch (a.type) {
    case "START": {
      const sessionId = `OSE-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      return {
        ...initialState,
        phase: "play",
        avatar: a.avatar,
        sessionId,
        participantLabel: (a.participantLabel ?? "").trim().slice(0, 60),
        startedAt: new Date().toISOString(),
      };
    }

    case "TICK": {
      if (s.phase !== "play" || s.active || s.activeObject || s.eventActive) return s;
      const minutes = Math.min(DAY_END, s.minutes + a.dt * DRIFT);
      if (minutes >= FORCE_AT) return { ...s, minutes, phase: "challenge", round: 0, points: [], meetingOpen: true };
      if (!s.eventResolved && minutes >= CLIENT_EVENT_AT) {
        return { ...s, minutes, eventActive: true };
      }
      if (!s.meetingOpen && minutes >= MEETING_AT) {
        return { ...s, minutes, meetingOpen: true, toast: mkToast(s, "Reunião do time às 14h, na Sala Aurora", "bell") };
      }
      return { ...s, minutes };
    }

    case "TALK":
      if (s.phase !== "play" || s.active || !CONVERSATIONS[a.id]) return s;
      return { ...s, active: { npcId: a.id, done: s.met.includes(a.id) } };

    case "ANSWER": {
      if (!s.active || s.active.done) return s;
      const conv = CONVERSATIONS[s.active.npcId];
      const choice = conv.choices.find((c) => c.id === a.choiceId);
      if (!choice || s.met.includes(conv.npcId)) return s;
      const best = conv.choices.find((c) => c.correct);
      const entry: DiaryEntry = {
        npcId: conv.npcId,
        learned: best?.insight ?? best?.feedback ?? "",
        atMinutes: Math.floor(s.minutes),
        insight: best?.insight,
      };
      const stats = { ...s.stats };
      if (choice.correct) for (const [k, v] of Object.entries(choice.effects ?? {})) stats[k as Stat] += v ?? 0;
      const met = [...s.met, conv.npcId];
      const clueReward = NPC_CLUE_REWARDS[conv.npcId];
      const clues = clueReward && !s.clues.includes(clueReward) ? [...s.clues, clueReward] : s.clues;
      let minutes = Math.min(DAY_END, s.minutes + conv.minutes);
      let next: GameState = { ...s, met, clues, diary: [...s.diary, entry], stats, minutes, firstContactAt: s.firstContactAt ?? Math.floor(s.minutes), answers: { ...s.answers, [conv.npcId]: choice.correct }, dialogueDecisions: [...s.dialogueDecisions, { npcId: conv.npcId, choiceId: choice.id, choiceText: choice.text, feedback: choice.feedback, correct: choice.correct, atMinutes: Math.floor(s.minutes) }], toast: mkToast(s, clueReward ? "Novo contato e conhecimento na caderneta" : "Novo contato na caderneta", "check") };
      if (met.length === NPCS.length && !s.meetingOpen) {
        minutes = Math.max(minutes, MEETING_AT);
        next = { ...next, minutes, meetingOpen: true, toast: mkToast(s, "Depois do almoço: reunião do time na Sala Aurora", "bell") };
      } else if (minutes >= MEETING_AT && !s.meetingOpen) {
        next = { ...next, meetingOpen: true, toast: mkToast(s, "Reunião do time às 14h, na Sala Aurora", "bell") };
      }
      return next;
    }

    case "CLOSE":
      return { ...s, active: null };

    case "DOOR":
      if (s.phase !== "play" || s.active || s.activeObject || s.eventActive) return s;
      // Garante que o acontecimento do cliente não seja pulado por uma corrida até a reunião.
      if (!s.eventResolved && s.minutes >= CLIENT_EVENT_AT) return { ...s, eventActive: true };
      if (!s.meetingOpen) return { ...s, toast: mkToast(s, "A sala está vazia por enquanto", "lock") };
      return { ...s, phase: "challenge", round: 0, points: [] };

    case "OBJECT":
      if (s.phase !== "play" || s.active || s.eventActive || !INTERACTIVE_OBJECTS[a.id]) return s;
      return { ...s, activeObject: a.id };

    case "OBJECT_COLLECT": {
      if (!s.activeObject) return s;
      const object = INTERACTIVE_OBJECTS[s.activeObject];
      if (!object) return s;
      const firstVisit = !s.usedObjects.includes(object.id);
      const newClue = !s.clues.includes(object.clueId);
      if (!firstVisit && !newClue) return s;
      const stats = { ...s.stats };
      if (firstVisit) {
        for (const [key, value] of Object.entries(object.effects ?? {})) stats[key as Stat] += value ?? 0;
      }
      const minutes = Math.min(DAY_END, s.minutes + (firstVisit ? object.minutes : 0));
      return {
        ...s,
        clues: newClue ? [...s.clues, object.clueId] : s.clues,
        usedObjects: firstVisit ? [...s.usedObjects, object.id] : s.usedObjects,
        stats,
        minutes,
        toast: mkToast(s, newClue ? "Nova pista registrada na caderneta" : "Objeto registrado como explorado", "check"),
      };
    }

    case "OBJECT_CLOSE":
      return { ...s, activeObject: null };

    case "CLIENT_EVENT_RESOLVE": {
      if (!s.eventActive || s.eventResolved) return s;
      const score = scoreClientEvent(a.choiceId, s.clues);
      return { ...s, eventResolved: true, eventChoice: a.choiceId, eventScore: score };
    }

    case "CLIENT_EVENT_CLOSE":
      return { ...s, eventActive: false };

    case "PICK": {
      if (s.phase !== "challenge" || s.points.length > s.round) return s;
      const round = CHALLENGE[s.round];
      const c = round?.choices.find((x) => x.id === a.choiceId);
      return c && round ? {
        ...s,
        points: [...s.points, c.points],
        challengeDecisions: [...s.challengeDecisions, { roundId: round.id, roundPrompt: round.prompt, choiceId: c.id, choiceText: c.text, points: c.points, feedback: c.feedback }],
      } : s;
    }

    case "NEXT":
      if (s.phase !== "challenge") return s;
      return s.round + 1 < CHALLENGE.length
        ? { ...s, round: s.round + 1 }
        : { ...s, phase: "end", completedAt: new Date().toISOString() };

    case "TOAST_OFF":
      return s.toast ? { ...s, toast: { ...s.toast, on: false } } : s;

    case "RESET":
      return initialState;
  }
}

/** Acrescenta feedback quando uma missão muda de pendente para concluída. */
export function reducer(s: GameState, a: Action): GameState {
  const next = reduceGameState(s, a);
  if (next === s || a.type === "START" || a.type === "RESET") return next;
  const before = new Set(getMissions(s.met, s.clues, s.usedObjects, s.points.length).filter((mission) => mission.done).map((mission) => mission.id));
  const newlyCompleted = getMissions(next.met, next.clues, next.usedObjects, next.points.length).find((mission) => mission.done && !before.has(mission.id));
  if (!newlyCompleted) return next;
  // Preserva avisos de abertura da reunião, que têm prioridade narrativa.
  if (next.toast?.icon === "bell" && next.toast.k !== (s.toast?.k ?? 0)) return next;
  return { ...next, toast: mkToast(next, `Missão concluída: ${newlyCompleted.title}`, "check") };
}

/** Máximo possível de cada indicador, calculado a partir do conteúdo. */
export function maxStats(): Record<Stat, number> {
  const max: Record<Stat, number> = { cultura: 0, conexoes: 0, colaboracao: 0 };
  for (const conv of Object.values(CONVERSATIONS)) {
    for (const k of Object.keys(max) as Stat[]) {
      max[k] += Math.max(0, ...conv.choices.map((c) => c.effects?.[k] ?? 0));
    }
  }
  return max;
}

export function summarize(s: GameState): DaySummary {
  const max = maxStats();
  const pct = (v: number, m: number) => (m ? Math.round(Math.min(100, (v / m) * 100)) : 0);
  const best = CHALLENGE.reduce((acc, r) => acc + Math.max(...r.choices.map((c) => c.points)), 0);
  const got = s.points.reduce((acc, p) => acc + p, 0);
  return {
    metCount: s.met.length,
    totalNpcs: NPCS.length,
    missed: NPCS.filter((n) => !s.met.includes(n.id)).map((n) => ({ npcId: n.id, teaser: TEASERS[n.id] })),
    stats: {
      cultura: pct(s.stats.cultura, max.cultura),
      conexoes: pct(s.stats.conexoes, max.conexoes),
      colaboracao: pct(s.stats.colaboracao, max.colaboracao),
    },
    challengeScore: pct(got, best),
  };
}

/** Relatório estruturado exportado pelo jogo e consumido pelo Supervisor Dashboard. */
export interface HrReport {
  schemaVersion: 1;
  reportId: string;
  participantLabel?: string;
  startedAt: string | null;
  completedAt: string | null;
  durationSeconds: number | null;
  pessoasConhecidas: number;
  totalPessoas: number;
  primeiraConversaAs: string | null;
  respostasAlinhadas: number;
  totalConversas: number;
  codigosAprendidos: number;
  desafioPontos: number;
  desafioMaximo: number;
  indicadores: Record<Stat, number>;
  desafioScore: number;
  pistasDescobertas: number;
  missoesConcluidas: number;
  totalMissoes: number;
  missoes: { id: string; titulo: string; tipo: "principal" | "secundaria"; concluida: boolean; progresso: string }[];
  pistasTotal: number;
  pistas: { id: string; titulo: string; fonte: string; categoria: string }[];
  objetosExplorados: number;
  totalObjetos: number;
  objetos: { id: string; titulo: string }[];
  eventoClienteResolvido: boolean;
  decisaoEvento: string | null;
  decisaoEventoTexto: string | null;
  feedbackEvento: string | null;
  pontosEvento: number;
  decisoesDialogo: { npcId: string; choiceId: string; escolha: string; feedback: string; correta: boolean; minutoDoDia: number }[];
  decisoesDesafio: { rodadaId: string; contexto: string; choiceId: string; escolha: string; pontos: number; feedback: string }[];
  /** Identifica explicitamente amostras criadas apenas para demonstração do painel. */
  modoDemonstracao?: boolean;
  /** Resultado da segunda fase comercial, quando realizada. */
  fechamentoMes?: MonthCloseReport;
}

export function buildReport(s: GameState): HrReport {
  const sum = summarize(s);
  const missions = getMissions(s.met, s.clues, s.usedObjects, s.points.length);
  const completedAt = s.completedAt ?? (s.phase === "end" ? new Date().toISOString() : null);
  const startMs = s.startedAt ? Date.parse(s.startedAt) : NaN;
  const endMs = completedAt ? Date.parse(completedAt) : NaN;
  const durationSeconds = Number.isFinite(startMs) && Number.isFinite(endMs) && endMs >= startMs
    ? Math.round((endMs - startMs) / 1000)
    : null;
  const reportId = s.sessionId || `OSE-LEGACY-${Date.now().toString(36).toUpperCase()}`;
  return {
    schemaVersion: 1,
    reportId,
    participantLabel: s.participantLabel || undefined,
    startedAt: s.startedAt,
    completedAt,
    durationSeconds,
    pessoasConhecidas: s.met.length,
    totalPessoas: NPCS.length,
    primeiraConversaAs: s.firstContactAt === null ? null : fmtClock(s.firstContactAt),
    respostasAlinhadas: Object.values(s.answers).filter(Boolean).length,
    totalConversas: s.met.length,
    codigosAprendidos: s.diary.filter((e) => e.insight).length,
    desafioPontos: s.points.reduce((a, b) => a + b, 0),
    desafioMaximo: CHALLENGE.reduce((acc, r) => acc + Math.max(...r.choices.map((c) => c.points)), 0),
    indicadores: sum.stats,
    desafioScore: sum.challengeScore,
    pistasDescobertas: s.clues.length,
    missoesConcluidas: countCompletedMissions(s.met, s.clues, s.usedObjects, s.points.length),
    totalMissoes: missions.length,
    missoes: missions.map((mission) => ({ id: mission.id, titulo: mission.title, tipo: mission.kind, concluida: mission.done, progresso: `${mission.progress}/${mission.total}` })),
    pistasTotal: Object.keys(CLUES).length,
    pistas: s.clues.flatMap((id) => {
      const clue = CLUES[id];
      return clue ? [{ id: clue.id, titulo: clue.title, fonte: clue.source, categoria: clue.category }] : [];
    }),
    objetosExplorados: s.usedObjects.length,
    totalObjetos: Object.keys(INTERACTIVE_OBJECTS).length,
    objetos: s.usedObjects.flatMap((id) => {
      const object = INTERACTIVE_OBJECTS[id];
      return object ? [{ id: object.id, titulo: object.title }] : [];
    }),
    eventoClienteResolvido: s.eventResolved,
    decisaoEvento: s.eventChoice,
    decisaoEventoTexto: CLIENT_EVENT_CHOICES.find((choice) => choice.id === s.eventChoice)?.title ?? null,
    feedbackEvento: (() => {
      const choice = CLIENT_EVENT_CHOICES.find((item) => item.id === s.eventChoice);
      if (!choice) return null;
      if (choice.id === "verify") return s.clues.includes("technical-feasibility") ? choice.feedbackWithClue : choice.feedbackWithoutClue;
      return choice.feedback;
    })(),
    pontosEvento: s.eventScore,
    decisoesDialogo: s.dialogueDecisions.map((decision) => ({ npcId: decision.npcId, choiceId: decision.choiceId, escolha: decision.choiceText, feedback: decision.feedback, correta: decision.correct, minutoDoDia: decision.atMinutes })),
    decisoesDesafio: s.challengeDecisions.map((decision) => ({ rodadaId: decision.roundId, contexto: decision.roundPrompt, choiceId: decision.choiceId, escolha: decision.choiceText, pontos: decision.points, feedback: decision.feedback })),
  };
}
