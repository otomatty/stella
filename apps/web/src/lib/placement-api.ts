import type { LearnerQuizQuestion, QuizAnswer } from "@stella/shared/cms/types";
import { apiFetch } from "@/lib/api-client";
import type { SkillMapStageNode } from "@/lib/skill-map-api";

export interface PlacementProblem {
  task_id: string;
  problem_id: string;
  title: string;
  passed: boolean;
}

export interface PlacementDetails extends NonNullable<SkillMapStageNode["placement"]> {
  pass_rate: number;
  status?: "code";
  problems?: PlacementProblem[];
  questions?: LearnerQuizQuestion[];
}

export interface PlacementQuizResult {
  status: "code" | "failed";
  passed: boolean;
  quiz_score: number;
  quiz_max: number;
  problems?: PlacementProblem[];
  retry_at?: string;
}

export function fetchPlacement(stageId: string, signal?: AbortSignal): Promise<PlacementDetails> {
  return apiFetch<PlacementDetails>(`/api/placement/${encodeURIComponent(stageId)}`, { signal });
}

export function submitPlacementQuiz(
  stageId: string,
  answers: QuizAnswer[],
  signal?: AbortSignal,
): Promise<PlacementQuizResult> {
  return apiFetch<PlacementQuizResult>(`/api/placement/${encodeURIComponent(stageId)}/quiz`, {
    method: "POST",
    body: { answers },
    signal,
  });
}
