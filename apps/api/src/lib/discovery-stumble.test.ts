/**
 * つまずき検知 (Phase 4) — **記録する短文に受講者の入力を混ぜない**ことを固定する。
 *
 * `discovery_requests.topic` は講師の待ち行列に並び、そのまま生成プロンプトの
 * `<discovery_context>` へ入る。短文は保存済みのレッスン名から組み、レッスンを
 * 特定できない場合はリクエストを積まない。
 */

import { beforeEach, describe, expect, it, vi } from "vitest";

import type { Db } from "../db/client.js";
import {
  countFailedQuizAttempts,
  resolveLessonStage,
  upsertDiscoveryRequest,
} from "./discovery-data.js";
import { noteQuizStumble, noteSubmissionStumble } from "./discovery-stumble.js";

vi.mock("./discovery-data.js", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./discovery-data.js")>();
  return {
    ...actual,
    countFailedQuizAttempts: vi.fn(),
    resolveLessonStage: vi.fn(),
    upsertDiscoveryRequest: vi.fn(async () => undefined),
  };
});

const db = {} as Db;

/** 記録された topic (最後の 1 件)。積まれていなければ null。 */
function lastTopic(): string | null {
  const call = vi.mocked(upsertDiscoveryRequest).mock.calls.at(-1);
  return call ? call[1].topic : null;
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(countFailedQuizAttempts).mockResolvedValue(2);
  vi.mocked(resolveLessonStage).mockResolvedValue({
    stageId: "id-b",
    lessonTitle: "配列の操作",
  });
});

describe("noteSubmissionStumble — 受講者の入力を混ぜない", () => {
  it("つまずきの文言は D1 のレッスン名から組む", async () => {
    await noteSubmissionStumble(db, { lessonId: "lesson-1" });
    expect(resolveLessonStage).toHaveBeenCalledWith(db, "lesson-1");
    expect(lastTopic()).toBe("課題のつまずき（配列の操作）");
  });

  it("レッスンが無ければ行を作らない", async () => {
    vi.mocked(resolveLessonStage).mockResolvedValue(null);
    await noteSubmissionStumble(db, {
      lessonId: "missing-lesson",
    });
    expect(resolveLessonStage).toHaveBeenCalledWith(db, "missing-lesson");
    expect(upsertDiscoveryRequest).not.toHaveBeenCalled();
  });

  it("レッスンに紐づかない提出は見送る", async () => {
    await noteSubmissionStumble(db, { lessonId: null });
    expect(upsertDiscoveryRequest).not.toHaveBeenCalled();
  });
});

describe("noteQuizStumble", () => {
  it("小テストの題名も D1 の正本 (lessons.title) から組む", async () => {
    await noteQuizStumble(db, {
      userId: "seed-learner",
      quizId: "quiz-1",
      lessonId: "lesson-1",
    });
    expect(resolveLessonStage).toHaveBeenCalledWith(db, "lesson-1");
    expect(lastTopic()).toBe("クイズ「配列の操作」");
  });

  it("1 回目の不合格では積まない", async () => {
    vi.mocked(countFailedQuizAttempts).mockResolvedValue(1);
    await noteQuizStumble(db, {
      userId: "seed-learner",
      quizId: "quiz-1",
      lessonId: "lesson-1",
    });
    expect(upsertDiscoveryRequest).not.toHaveBeenCalled();
  });

  it("レッスンが無ければ行を作らない", async () => {
    vi.mocked(resolveLessonStage).mockResolvedValue(null);
    await noteQuizStumble(db, {
      userId: "seed-learner",
      quizId: "quiz-1",
      lessonId: "missing-lesson",
    });
    expect(upsertDiscoveryRequest).not.toHaveBeenCalled();
  });
});
