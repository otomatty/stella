import { addStudyDays, studyDateStartMs, toStudyDate, toStudyHour } from "../study/activity.js";
import type { SrsReviewSlot } from "./types.js";

export const TRAINING_MIN_LAPSES = 2;
export const RECENT_WINDOW = 5;
export const RECENT_ACCURACY_THRESHOLD = 0.6;
export const MASTERY_STREAK_DAYS = 3;
export const TRAINING_MAX_INTERVAL_DAYS = 3;
export const TRAINING_DAILY_SHARE = 0.4;

export const SLOT_MAX = 10;
export const SLOT_MIN = 5;
export const EVENING_START_HOUR = 15;

export function reviewSlotOf(at: Date): {
  slot: SrsReviewSlot;
  studyDate: string;
  startsAt: Date;
  endsAt: Date;
} {
  const studyDate = toStudyDate(at);
  const dayStart = studyDateStartMs(studyDate);
  const eveningStart = dayStart + EVENING_START_HOUR * 3_600_000;
  const evening = toStudyHour(at.getTime()) >= EVENING_START_HOUR;
  return {
    slot: evening ? "evening" : "morning",
    studyDate,
    startsAt: new Date(evening ? eveningStart : dayStart),
    endsAt: new Date(evening ? studyDateStartMs(addStudyDays(studyDate, 1)) : eveningStart),
  };
}

export interface TrainingState {
  lapses: number;
  lastLapseAt: Date | null;
  recentOutcomes: string;
  streakDays: number;
  lastCorrectDate: string | null;
  trainingSince: Date | null;
  masteredAt: Date | null;
}

export function isTrainingCandidate({
  lapses,
  recentOutcomes,
}: Pick<TrainingState, "lapses" | "recentOutcomes">): boolean {
  if (lapses < TRAINING_MIN_LAPSES || recentOutcomes.length === 0) return false;
  const correctCount = [...recentOutcomes].filter((outcome) => outcome === "1").length;
  return (
    recentOutcomes.endsWith("0") || correctCount / recentOutcomes.length < RECENT_ACCURACY_THRESHOLD
  );
}

export function nextTrainingState(
  prev: TrainingState | null,
  correct: boolean,
  at: Date,
  studyDate: string,
): { state: TrainingState; becameTraining: boolean; becameMastered: boolean } {
  const lastCorrectDate = prev?.lastCorrectDate ?? null;
  const advanced = correct && lastCorrectDate !== studyDate;
  const state: TrainingState = {
    lapses: (prev?.lapses ?? 0) + Number(!correct),
    lastLapseAt: correct ? (prev?.lastLapseAt ?? null) : at,
    recentOutcomes: `${prev?.recentOutcomes ?? ""}${correct ? "1" : "0"}`.slice(-RECENT_WINDOW),
    streakDays: correct ? (prev?.streakDays ?? 0) + Number(advanced) : 0,
    lastCorrectDate: advanced ? studyDate : lastCorrectDate,
    trainingSince: prev?.trainingSince ?? null,
    masteredAt: prev?.masteredAt ?? null,
  };
  const inTraining = state.trainingSince !== null;
  const becameTraining = !inTraining && isTrainingCandidate(state);
  const becameMastered = inTraining && state.streakDays >= MASTERY_STREAK_DAYS;
  if (becameTraining) {
    state.trainingSince = at;
    state.masteredAt = null;
  } else if (becameMastered) {
    state.trainingSince = null;
    state.masteredAt = at;
  }
  return { state, becameTraining, becameMastered };
}

export function capTrainingInterval(intervalDays: number, inTraining: boolean): number {
  return inTraining ? Math.min(intervalDays, TRAINING_MAX_INTERVAL_DAYS) : intervalDays;
}

export function allocateDailyReview<T>({
  trainingDue,
  otherDue,
  capacity,
  trainingMax,
}: {
  trainingDue: T[];
  otherDue: T[];
  capacity: number;
  trainingMax: number;
}): T[] {
  const limit = Math.floor(capacity);
  if (limit <= 0) return [];
  const priority = trainingDue.slice(0, Math.min(limit, Math.max(0, Math.floor(trainingMax))));
  const others = otherDue.slice(0, limit - priority.length);
  return [...priority, ...others, ...trainingDue.slice(priority.length, limit - others.length)];
}
