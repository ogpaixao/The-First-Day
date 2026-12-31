export type MonthCloseStatus = "signed" | "validation" | "pipeline";

export interface MonthCloseAnswer {
  questionId: string;
  questionTitle: string;
  dimension: string;
  choiceId: string;
  choiceText: string;
  score: number;
  maxScore: number;
  feedback: string;
}

export interface MonthCloseAttempt {
  dayLabel: string;
  accountId: string;
  accountName: string;
  sector: string;
  contractValue: number;
  /** Mantido para compatibilidade com relatórios anteriores. */
  choiceId: string;
  /** Resumo da avaliação de cinco decisões. */
  choiceText: string;
  status: MonthCloseStatus;
  closedValue: number;
  contactsUsed: string[];
  feedback: string;
  score?: number;
  maxScore?: number;
  questionAnswers?: MonthCloseAnswer[];
}

export interface MonthCloseReport {
  schemaVersion: 1;
  completedAt: string;
  targetAcv: number;
  bookedBefore: number;
  gapBefore: number;
  closedValue: number;
  bookedAfter: number;
  targetHit: boolean;
  connectionsAdded: string[];
  questionCount?: number;
  answeredCount?: number;
  attempts: MonthCloseAttempt[];
}
