import type { ProblemResultSource } from "./problem-steps.js";
/** 管理者による完了状態の変更。コードはこの API に含めない。 */
export type CompletionReviewSource = "ai" | "human" | "tests" | "manual";
export interface ManualCompletionItem {
  taskId: string;
  /** 省略すると、済みにする側は今の版の全問、取り消し側は課題全体 (旧問題の manual も含む)。 */
  problemIds?: string[];
}
export interface ManualCompletionRequest {
  userId: string;
  stageId: string;
  items: ManualCompletionItem[];
  /** 完了にした理由。省略または空欄でもよい。 */
  reason?: string;
}
export type ManualRevokeRequest = Omit<ManualCompletionRequest, "reason">;
export interface ManualCompletionResult {
  inserted: number;
  skipped: number;
  passedTaskIds: string[];
}
export interface ManualRevokeResult {
  deleted: number;
  blocked: { taskId: string; problemId?: string; reason: string }[];
}
export interface ManualCompletionView {
  userId: string;
  stageId: string;
  units: {
    id: string;
    title: string;
    tasks: {
      id: string;
      title: string;
      status: string;
      reviewSource: CompletionReviewSource | null;
      manualReason: string | null;
      /** 現行版から消えた問題の manual の行数。進捗の件数には含めない。 */
      obsoleteManualProblems: number;
      problems: {
        id: string;
        title: string;
        status: "passed" | "not-submitted";
        source: ProblemResultSource | null;
        manualReason: string | null;
        manualByName: string | null;
        manualAt: string | null;
      }[];
    }[];
  }[];
}
