import type { TaskKind } from "./manifest.js";

export type SupportRecordKind = "consult" | "human-review";

export const SUPPORT_RECORD_LABELS: Record<SupportRecordKind, string> = {
  consult: "管理者への相談",
  "human-review": "人のレビュー",
};

export interface SupportRecordEvent {
  kind: SupportRecordKind;
  at: string;
  detail?: string;
}

/** 03 §7 の水準。未確認は証拠が無い状態なので値を持たない (null)。 */
export type EvidenceLevel = "independent" | "retained";

export const EVIDENCE_LEVEL_LABELS: Record<EvidenceLevel | "unconfirmed", string> = {
  unconfirmed: "未確認",
  independent: "確認済み",
  retained: "時間を空けて確認",
};

/** 手元の確認の要約。実行ごとの履歴・コード・メッセージは持たない。 */
export interface TaskLocalRunSummary {
  passed: number;
  failed: number;
  error: number;
  /** 最後の合格から続けて失敗した回数 (環境のエラーは数えない)。 */
  failureStreak: number;
  lastOutcome: "passed" | "failed" | "error";
  /** 最後の確認で通らなかった手順の種類 (`lint`・`test` など)。 */
  lastFailedSteps: string[];
  /** 最後の確認のテストの件数。テストのない課題では null。 */
  lastTests: { passed: number; failed: number } | null;
  lastRunAt: string;
}

export interface TaskSupportRecord {
  taskId: string;
  title: string;
  kind: TaskKind;
  stageId: string;
  stageTitle: string;
  /** 確かめるスキルを持つ課題か。持たない課題には水準を出さない。 */
  assessesSkills: boolean;
  /** 合格の証拠の水準。合格していなければ null (未確認)。 */
  level: EvidenceLevel | null;
  counts: Partial<Record<SupportRecordKind, number>>;
  /** 新しい順。多いときは新しいものから一定数だけ。 */
  events: SupportRecordEvent[];
  localRuns: TaskLocalRunSummary | null;
}
