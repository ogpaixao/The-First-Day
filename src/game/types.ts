import type { ReactNode } from "react";

export type Stat = "cultura" | "conexoes" | "colaboracao";
export type Expression = "neutral" | "happy" | "surprised" | "awkward";
export type PlayerAvatarId = "p1" | "p2" | "p3" | "p4";
export type RenderAvatar = (npcId: string, expression: Expression, size: number) => ReactNode;

export interface NpcInfo { id: string; name: string; role: string; color: string }

export interface Choice { id: string; text: string; correct: boolean; feedback: string; bestAnswer?: string; effects?: Partial<Record<Stat, number>>; insight?: string }

export interface Conversation { id: string; npcId: string; minutes: number; lines: { text: string; expression?: Expression }[]; question: string; choices: Choice[]; doneLine: string }

export interface DiaryEntry { npcId: string; learned: string; atMinutes: number; insight?: string }

export interface ChallengeChoice { id: string; text: string; requiresAnyOf?: string[]; requiresCluesAnyOf?: string[]; points: number; feedback: string }
export interface ChallengeRound { id: string; prompt: string; choices: ChallengeChoice[] }

export interface DaySummary { metCount: number; totalNpcs: number; missed: { npcId: string; teaser: string }[]; stats: Record<Stat, number>; challengeScore: number }
