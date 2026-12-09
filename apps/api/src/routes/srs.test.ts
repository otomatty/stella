import type {
  SrsAnswerResult,
  SrsTodaySummary,
  SrsTrainingCount,
  SrsTrainingQuestions,
  SrsTrainingSummary,
} from "@stella/shared/srs/types";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { Env } from "../env.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { quizRoute } from "./quiz.js";
import { srsRoute } from "./srs.js";
import { srsTrainingRoute } from "./srs-training.js";

const secret = "srs-test-secret";
const today = "2026-12-01";
const dayStart = Date.parse("2026-11-30T15:00:00Z");
const evening = Date.parse("2026-12-01T06:00:00Z");
const dayEnd = Date.parse("2026-12-01T15:00:00Z");
let sqlite: ReturnType<typeof sqliteD1>["sqlite"];
let testApp: ReturnType<typeof mountTestApp>;
let token: string;

beforeEach(async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(evening - 1);
  const db = sqliteD1();
  sqlite = db.sqlite;
  sqlite.exec(`
    INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
    INSERT INTO profiles (id, tenant_id, role, display_name, created_at) VALUES
      ('learner', 'ses', 'student', '受講者', 1), ('other', 'ses', 'student', '別の受講者', 1);
  `);
  stage("main");
  quiz("quiz", "main");
  testApp = mountTestApp(
    { DB: db.binding, AUTH_JWT_SECRET: secret } as Env,
    srsRoute,
    srsTrainingRoute,
    quizRoute,
  );
  token = await signAccessToken(secret, "learner", "learner@example.test");
});

afterEach(() => {
  vi.useRealTimers();
  sqlite.close();
});

function stage(id: string, status = "published", enrollment: string | null = "active", format = 2) {
  sqlite
    .prepare(`
    INSERT INTO stages (id, tenant_id, slug, title, status, format, created_at, updated_at)
    VALUES (?, 'ses', ?, ?, ?, ?, 1, 1)
  `)
    .run(id, id, id, status, format);
  sqlite
    .prepare(`
    INSERT INTO sections (id, stage_id, title, created_at) VALUES (?, ?, ?, 1)
  `)
    .run(id, id, id);
  if (enrollment) {
    sqlite
      .prepare(`
      INSERT INTO enrollments (id, tenant_id, user_id, stage_id, status, enrolled_at)
      VALUES (?, 'ses', 'learner', ?, ?, 1)
    `)
      .run(id, id, enrollment);
  }
}

function lesson(id: string, section: string, order: number, type: string) {
  sqlite
    .prepare(`
    INSERT INTO lessons (id, section_id, title, type, "order", created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, 1, 1)
  `)
    .run(id, section, id, type, order);
}

function quiz(id: string, section: string, order = 0, source = "knowledge") {
  lesson(id, section, order, "quiz");
  sqlite
    .prepare(`
    INSERT INTO quizzes (id, lesson_id, source, created_at, updated_at) VALUES (?, ?, ?, 1, 1)
  `)
    .run(id, id, source);
}

function question(id: string, quizId = "quiz", materials: string[] = []) {
  sqlite
    .prepare(`
    INSERT INTO quiz_questions (
      id, quiz_id, kind, prompt, explanation, material_lesson_ids, created_at, updated_at
    ) VALUES (?, ?, 'single', ?, '解説', ?, 1, 1)
  `)
    .run(id, quizId, id, JSON.stringify(materials));
  sqlite
    .prepare(`
    INSERT INTO quiz_options (id, question_id, label, is_correct) VALUES (?, ?, '正解の選択肢', 1)
  `)
    .run(`${id}-option`, id);
}

function card(
  id: string,
  {
    quizId = "quiz",
    user = "learner",
    due = today,
    reviewed = dayStart - 1,
    lapses = 0,
    training = false,
    masteredAt = null as number | null,
    materials = [] as string[],
  } = {},
) {
  question(id, quizId, materials);
  sqlite
    .prepare(`
    INSERT INTO review_cards (
      id, tenant_id, user_id, question_id, due_date, last_reviewed_at, created_at,
      lapses, last_lapse_at, training_since, mastered_at, streak_days
    ) VALUES (?, 'ses', ?, ?, ?, ?, 1, ?, ?, ?, ?, ?)
  `)
    .run(
      id,
      user,
      id,
      due,
      reviewed,
      lapses,
      lapses ? reviewed : null,
      training ? reviewed : null,
      masteredAt,
      training ? 1 : 0,
    );
}

function log(id: string, questionId: string, at: number, source = "daily", correct = false) {
  sqlite
    .prepare(`
    INSERT INTO review_logs (id, tenant_id, user_id, card_id, question_id, correct, answered_at, source)
    VALUES (?, 'ses', 'learner', ?, ?, ?, ?, ?)
  `)
    .run(id, questionId, questionId, Number(correct), at, source);
}

async function get<T>(path: string): Promise<T> {
  const response = await request(testApp.app, testApp.env, `/api/srs/${path}`, { token });
  expect(response.status).toBe(200);
  return json<T>(response);
}

async function review() {
  return (await get<{ review: SrsTodaySummary }>("today")).review;
}

function answer(id: string, mode?: unknown) {
  return request(testApp.app, testApp.env, "/api/srs/answer", {
    method: "POST",
    token,
    body: JSON.stringify({ question_id: id, selected_option_ids: [`${id}-option`], mode }),
  });
}

function readCard(id: string) {
  return sqlite.prepare("SELECT * FROM review_cards WHERE id = ?").get(id);
}

describe("復習対象の設定", () => {
  it("対象外の設問も採点し、クイズの提出とカード補完では対象の設問だけをカードにする", async () => {
    question("included");
    question("excluded");
    sqlite.exec("UPDATE quiz_questions SET review_eligible = 0 WHERE id = 'excluded'");
    const answers = ["included", "excluded"].map((id) => ({
      question_id: id,
      selected_option_ids: [`${id}-option`],
    }));
    const response = await request(testApp.app, testApp.env, "/api/quiz/quiz/attempt", {
      method: "POST",
      token,
      body: JSON.stringify({ answers }),
    });
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({
      result: { score: 2, max_score: 2, passed: true },
    });
    expect(
      sqlite
        .prepare("SELECT question_id, correct FROM quiz_attempt_results ORDER BY question_id")
        .all(),
    ).toEqual([
      { question_id: "excluded", correct: 1 },
      { question_id: "included", correct: 1 },
    ]);
    const cards = () => sqlite.prepare("SELECT question_id FROM review_cards").all();
    expect(cards()).toEqual([{ question_id: "included" }]);

    // 受験が保存され、カードの反映だけ失敗した状態を作る。
    sqlite.exec("DELETE FROM review_cards");
    await review();
    expect(cards()).toEqual([{ question_id: "included" }]);
  });

  it("対象外の既存カードとログを出題・一覧・集計・解答から除き、対象に戻すと再表示する", async () => {
    card("included", { training: true });
    card("excluded-training", { training: true, lapses: 9 });
    card("excluded-mastered", { masteredAt: dayStart });
    log("excluded-morning", "excluded-training", dayStart + 1);
    log("excluded-evening", "excluded-mastered", evening + 1, "daily", true);
    const savedCard = readCard("excluded-training");
    const savedLogs = sqlite.prepare("SELECT * FROM review_logs").all();
    sqlite.exec("UPDATE quiz_questions SET review_eligible = 0 WHERE id LIKE 'excluded-%'");
    vi.setSystemTime(evening + 2);

    const daily = await review();
    expect(daily.questions.map((q) => q.id)).toEqual(["included"]);
    expect(daily).toMatchObject({
      due_total: 1,
      training_total: 1,
      answered_today: 0,
      answered_in_slot: 0,
    });
    const training = await get<SrsTrainingSummary>("training");
    expect(training.items.map((item) => item.question_id)).toEqual(["included"]);
    expect(await get<SrsTrainingCount>("training/count")).toEqual({
      training_total: 1,
      mastered_total: 0,
      today_remaining: 1,
    });
    expect(
      (await get<SrsTrainingQuestions>("training/questions")).questions.map((q) => q.id),
    ).toEqual(["included"]);
    for (const mode of ["daily", "training", "retry", "relearn"]) {
      expect((await answer("excluded-training", mode)).status).toBe(403);
    }
    expect(readCard("excluded-training")).toEqual(savedCard);
    expect(sqlite.prepare("SELECT * FROM review_logs").all()).toEqual(savedLogs);

    sqlite.exec("UPDATE quiz_questions SET review_eligible = 1 WHERE id LIKE 'excluded-%'");
    expect((await review()).questions[0]).toMatchObject({ id: "excluded-training", relearn: true });
    expect(await get<SrsTrainingCount>("training/count")).toEqual({
      training_total: 2,
      mastered_total: 1,
      // excluded-training は今日の朝の復習で解いたので、今日の残りに数えない。
      today_remaining: 1,
    });
  });
});

describe("今日の復習", () => {
  it("14:59 は朝、15:00 は夜の回で、空いた朝の枠を夜に持ち越さない", async () => {
    for (let i = 0; i < 13; i++) card(`q${i}`);
    const morning = await review();
    expect(morning).toMatchObject({
      slot: "morning",
      slot_ends_at: "2026-12-01T06:00:00.000Z",
      next_slot_starts_at: "2026-12-01T06:00:00.000Z",
      slot_max: 10,
      answered_in_slot: 0,
      answered_today: 0,
      due_total: 13,
      today,
    });
    expect(morning.questions).toHaveLength(10);

    vi.setSystemTime(evening);
    const night = await review();
    expect(night).toMatchObject({
      slot: "evening",
      slot_ends_at: "2026-12-01T15:00:00.000Z",
      next_slot_starts_at: "2026-12-01T15:00:00.000Z",
      answered_in_slot: 0,
      slot_max: 10,
    });
    expect(night.questions).toHaveLength(10);
  });

  it("期日切れが足りない回は今日まだ解いていないカードを前倒しし、解答済み込みで 5 問にする", async () => {
    card("due");
    card("solved", { due: "2026-12-02", reviewed: dayStart });
    card("retried", { due: "2026-12-02" });
    card("tomorrow3", { due: "2026-12-02" });
    card("tomorrow1", { due: "2026-12-02" });
    card("tomorrow2", { due: "2026-12-02" });
    card("later", { due: "2026-12-03" });
    log("morning", "solved", dayStart, "daily", true);
    log("retried", "retried", dayStart, "retry");

    const morning = await review();
    expect(morning.answered_in_slot).toBe(1);
    expect(morning.questions.map((q) => q.id)).toEqual([
      "due",
      "tomorrow1",
      "tomorrow2",
      "tomorrow3",
    ]);
    vi.setSystemTime(evening);
    const night = await review();
    expect(night.answered_in_slot).toBe(0);
    expect(night.questions.map((q) => q.id)).toEqual([
      "due",
      "tomorrow1",
      "tomorrow2",
      "tomorrow3",
      "later",
    ]);
  });

  it("特訓中の期日切れを 4 問先に出し、残る枠は通常の期日切れを優先する", async () => {
    for (let i = 0; i < 6; i++) card(`training${i}`, { training: true, due: "2026-11-29" });
    for (let i = 0; i < 8; i++) card(`normal${i}`, { due: "2026-11-28" });
    card("training-future", { training: true, due: "2026-12-04" });
    const queue = await review();
    expect(queue).toMatchObject({ due_total: 14, training_total: 7 });
    expect(queue.questions.map((q) => q.id)).toEqual([
      "training0",
      "training1",
      "training2",
      "training3",
      "normal0",
      "normal1",
      "normal2",
      "normal3",
      "normal4",
      "normal5",
    ]);
    expect(queue.questions.map((q) => q.in_training)).toEqual([
      true,
      true,
      true,
      true,
      false,
      false,
      false,
      false,
      false,
      false,
    ]);
  });

  it("朝の誤答を夜の先頭に出し、各回の解答数には daily と relearn だけを数える", async () => {
    stage("closed", "published", null);
    quiz("closed-quiz", "closed");
    card("closed", { quizId: "closed-quiz" });
    card("mistake", { due: "2026-12-03", reviewed: evening - 1, training: true });
    card("already-done", { due: "2026-11-30" });
    card("training-mistake", { due: "2026-12-03", reviewed: evening - 1 });
    card("evening-mistake", { due: "2026-12-03", reviewed: evening });
    for (let i = 0; i < 10; i++) card(`q${i}`);

    log("wrong", "mistake", evening - 1);
    log("wrong-again", "mistake", evening - 2);
    log("closed-mistake", "closed", evening - 1);
    log("first", "already-done", dayStart);
    log("second", "already-done", evening, "relearn", true);
    log("training", "training-mistake", evening - 1, "training");
    log("retry", "mistake", evening, "retry");
    log("night", "evening-mistake", evening);
    log("yesterday", "already-done", dayStart - 1);
    log("tomorrow", "already-done", dayEnd);

    const morning = await review();
    expect(morning).toMatchObject({ answered_in_slot: 4, answered_today: 6 });
    expect(morning.questions).toHaveLength(6);
    expect(morning.questions.every((q) => q.relearn === false)).toBe(true);

    vi.setSystemTime(evening);
    const night = await review();
    expect(night).toMatchObject({ answered_in_slot: 2, answered_today: 6, due_total: 11 });
    expect(night.questions.map((q) => q.id)).toEqual([
      "mistake",
      "q0",
      "q1",
      "q2",
      "q3",
      "q4",
      "q5",
      "q6",
    ]);
    expect(night.questions[0]).toMatchObject({ relearn: true, in_training: true });
    expect(night.questions[0]).not.toHaveProperty("explanation");
    expect(night.questions[0]?.options[0]).not.toHaveProperty("is_correct");
  });
});

describe("復習の解答", () => {
  it("夜の解き直しは朝の daily の誤答があるときだけ受け付け、カードを更新せず 1 回だけ記録する", async () => {
    card("wrong", { training: true, lapses: 3, due: "2026-12-02" });
    card("correct");
    card("train");
    card("yesterday");
    log("wrong", "wrong", evening - 1);
    log("correct", "correct", evening - 1, "daily", true);
    log("train", "train", evening - 1, "training");
    log("yesterday", "yesterday", dayStart - 1);
    const before = readCard("wrong");

    expect((await answer("wrong", "relearn")).status).toBe(409);
    vi.setSystemTime(evening);
    for (const id of ["correct", "train", "yesterday"]) {
      expect((await answer(id, "relearn")).status).toBe(409);
    }
    const responses = await Promise.all([answer("wrong", "relearn"), answer("wrong", "relearn")]);
    expect(responses.map((res) => res.status).sort()).toEqual([200, 409]);
    const success = responses.find((res) => res.ok);
    expect(await success?.json()).toMatchObject({
      result: {
        correct: true,
        correct_option_ids: ["wrong-option"],
        explanation: "解説",
        due_date: "2026-12-02",
        in_training: true,
        became_mastered: false,
        materials: [],
      },
    });
    expect(readCard("wrong")).toEqual(before);
    expect(
      sqlite.prepare("SELECT card_id, correct FROM review_logs WHERE source = 'relearn'").all(),
    ).toEqual([{ card_id: "wrong", correct: 1 }]);
    expect((await review()).questions.some((q) => q.id === "wrong")).toBe(false);
  });

  it("retry はカードを保ち、training はカードを更新する。同じ日の 2 回目は解き直しになる。不正な mode は 400", async () => {
    card("q", { training: true, lapses: 2 });
    const before = readCard("q");
    for (const mode of ["other", "", null, 1]) {
      expect((await answer("q", mode)).status).toBe(400);
    }
    expect(sqlite.prepare("SELECT * FROM review_logs").all()).toEqual([]);

    const retry = await answer("q", "retry");
    expect(retry.status).toBe(200);
    expect((await json<{ result: SrsAnswerResult }>(retry)).result).toMatchObject({
      correct: true,
      due_date: today,
      interval_days: 1,
      in_training: true,
      became_mastered: false,
    });
    expect(readCard("q")).toEqual(before);

    sqlite.exec(
      "UPDATE review_cards SET streak_days = 2, last_correct_date = '2026-11-30' WHERE id = 'q'",
    );
    const training = await answer("q", "training");
    expect(training.status).toBe(200);
    expect((await json<{ result: SrsAnswerResult }>(training)).result).toMatchObject({
      correct: true,
      in_training: false,
      became_mastered: true,
      counted: true,
    });
    expect(readCard("q")).toMatchObject({
      training_since: null,
      mastered_at: evening - 1,
      streak_days: 3,
    });

    const mastered = readCard("q");
    const again = await answer("q");
    expect(again.status).toBe(200);
    expect((await json<{ result: SrsAnswerResult }>(again)).result).toMatchObject({
      correct: true,
      in_training: false,
      became_mastered: false,
      counted: false,
    });
    expect(readCard("q")).toEqual(mastered);
    expect(sqlite.prepare("SELECT card_id, source FROM review_logs ORDER BY rowid").all()).toEqual([
      { card_id: "q", source: "retry" },
      { card_id: "q", source: "training" },
      { card_id: "q", source: "retry" },
    ]);
  });

  it("解答の教材リンクを、受講中の公開ステージのレッスンだけ元の参照順で返す", async () => {
    stage("private", "draft");
    stage("unenrolled", "published", null);
    stage("completed", "published", "completed");
    lesson("first", "main", 1, "video");
    lesson("second", "main", 2, "slides");
    lesson("draft", "private", 0, "text");
    lesson("locked", "unenrolled", 0, "text");
    lesson("finished", "completed", 0, "text");
    card("q", {
      materials: [
        "second",
        "draft",
        "missing",
        "locked",
        ...Array.from({ length: 100 }, (_, i) => `absent-${i}`),
        "first",
        "finished",
      ],
    });

    const response = await answer("q");
    expect(response.status).toBe(200);
    expect((await json<{ result: SrsAnswerResult }>(response)).result.materials).toEqual([
      { lesson_id: "second", stage_id: "main", title: "second", type: "slides" },
      { lesson_id: "first", stage_id: "main", title: "first", type: "video" },
    ]);
  });
});

describe("特訓", () => {
  it("本人の公開・受講中の問題だけを並べ、教材とできるようになった問題を数える", async () => {
    stage("an-earlier-stage", "published", "active", 1);
    quiz("legacy", "an-earlier-stage", 0, "practice");
    quiz("more", "main", 5);
    quiz("earlier", "main", -1);
    lesson("first", "main", 1, "text");
    lesson("second", "main", 2, "slides");
    card("more-1", { quizId: "more", training: true, lapses: 2, materials: ["first"] });
    card("more-2", {
      quizId: "more",
      training: true,
      lapses: 7,
      materials: ["second", "missing", "first"],
      masteredAt: dayStart,
    });
    card("legacy-1", { quizId: "legacy", training: true, lapses: 4 });
    card("earlier-1", { quizId: "earlier", training: true, lapses: 3 });
    card("quiz-1", { training: true, lapses: 5 });
    card("mastered-recent", { masteredAt: dayStart });
    card("mastered-yesterday", { masteredAt: dayStart - 86_400_000 });
    card("mastered-old", { masteredAt: dayStart - 31 * 86_400_000 });
    card("other-training", { user: "other", training: true });
    card("other-mastered", { user: "other", masteredAt: dayStart });
    stage("unenrolled", "published", null);
    quiz("locked", "unenrolled");
    card("locked-training", { quizId: "locked", training: true });
    card("locked-mastered", { quizId: "locked", masteredAt: dayStart });

    const summary = await get<SrsTrainingSummary>("training");
    expect(summary).toMatchObject({
      training_total: 5,
      mastered_total: 3,
      mastered_today: 1,
      mastered_this_week: 2,
    });
    expect(summary).not.toHaveProperty("groups");
    expect(summary).not.toHaveProperty("mastered_recent");
    expect(await get<SrsTrainingCount>("training/count")).toEqual({
      training_total: 5,
      mastered_total: 3,
      today_remaining: 5,
    });
    expect(summary.items.map((item) => item.question_id)).toEqual([
      "more-2",
      "quiz-1",
      "legacy-1",
      "earlier-1",
      "more-1",
    ]);
    expect(summary.items[0]).toEqual({
      question_id: "more-2",
      prompt: "more-2",
      quiz_lesson_id: "more",
      quiz_lesson_title: "more",
      stage_id: "main",
      stage_title: "main",
      source: { kind: "stage", stage_id: "main", stage_title: "main" },
      lapses: 7,
      streak_days: 1,
      due_date: today,
      reviewed_today: false,
      status: "today",
      materials: [
        { lesson_id: "second", stage_id: "main", title: "second", type: "slides" },
        { lesson_id: "first", stage_id: "main", title: "first", type: "text" },
      ],
    });
  });

  it("出題は本人の公開・受講中の対象カードに絞り、全体の取得は 20 問まで", async () => {
    stage("unenrolled", "published", null);
    stage("draft", "draft");
    quiz("locked", "unenrolled");
    quiz("hidden", "draft");
    quiz("not-knowledge", "main", 0, "practice");
    quiz("only-other", "main");
    card("locked", { quizId: "locked", training: true, lapses: 99 });
    card("hidden", { quizId: "hidden", training: true, lapses: 99 });
    card("not-knowledge", { quizId: "not-knowledge", training: true, lapses: 99 });
    card("only-other", { quizId: "only-other", user: "other", training: true, lapses: 99 });
    card("other", { user: "other", training: true, lapses: 99 });
    card("ordinary", { lapses: 99 });
    for (let i = 1; i <= 21; i++) card(`q${i}`, { training: true, lapses: i });

    const { questions } = await get<SrsTrainingQuestions>("training/questions");
    expect(questions.map((q) => q.id)).toEqual(Array.from({ length: 20 }, (_, i) => `q${21 - i}`));
    expect(questions[0]).toMatchObject({ in_training: true, prompt: "q21" });
    expect(questions[0]).not.toHaveProperty("explanation");
    expect(questions[0]?.options[0]).not.toHaveProperty("is_correct");
  });
});

describe("特訓の今日の計画 (#424)", () => {
  it("今日の残り・今日は済・明日以降に分けて並べ、出題とバッジは今日の残りだけを数える", async () => {
    const monday = dayStart - 86_400_000;
    card("due-old", { training: true, lapses: 3, due: "2026-11-29" });
    card("due-today", { training: true, lapses: 5 });
    card("retried", { training: true, lapses: 2 });
    log("retried-log", "retried", dayStart + 1, "retry", true);
    card("done", { training: true, lapses: 4, due: "2026-12-02" });
    log("done-log", "done", dayStart + 1, "daily", true);
    card("tomorrow", { training: true, lapses: 2, due: "2026-12-02" });
    card("later", { training: true, lapses: 9, due: "2026-12-04" });
    card("mastered-today", { masteredAt: dayStart + 1 });
    card("mastered-monday", { masteredAt: monday + 1 });
    card("mastered-last-week", { masteredAt: monday - 1 });

    const summary = await get<SrsTrainingSummary>("training");
    expect(summary).toMatchObject({
      today,
      training_total: 6,
      mastered_total: 3,
      today_remaining: 3,
      done_today: 1,
      tomorrow_total: 1,
      mastered_today: 1,
      mastered_this_week: 2,
    });
    expect(
      summary.items.map(({ question_id, status, due_date, reviewed_today }) => ({
        question_id,
        status,
        due_date,
        reviewed_today,
      })),
    ).toEqual([
      { question_id: "due-old", status: "today", due_date: "2026-11-29", reviewed_today: false },
      { question_id: "due-today", status: "today", due_date: today, reviewed_today: false },
      { question_id: "retried", status: "today", due_date: today, reviewed_today: false },
      { question_id: "done", status: "done", due_date: "2026-12-02", reviewed_today: true },
      { question_id: "tomorrow", status: "later", due_date: "2026-12-02", reviewed_today: false },
      { question_id: "later", status: "later", due_date: "2026-12-04", reviewed_today: false },
    ]);
    expect(summary.items[0]).toMatchObject({
      prompt: "due-old",
      quiz_lesson_id: "quiz",
      stage_id: "main",
      lapses: 3,
      streak_days: 1,
      materials: [],
    });
    expect(await get<SrsTrainingCount>("training/count")).toEqual({
      training_total: 6,
      mastered_total: 3,
      today_remaining: 3,
    });
    expect(
      (await get<SrsTrainingQuestions>("training/questions")).questions.map((q) => q.id),
    ).toEqual(["due-old", "due-today", "retried"]);
  });

  it("カードを進めるのは復習と特訓を合わせて 1 日 1 回で、次の学習日にはまた進む", async () => {
    card("q", { training: true, lapses: 2 });
    const first = await answer("q", "training");
    expect((await json<{ result: SrsAnswerResult }>(first)).result).toMatchObject({
      counted: true,
      in_training: true,
      due_date: "2026-12-02",
    });
    const advanced = readCard("q");
    expect(advanced).toMatchObject({ streak_days: 2, last_correct_date: today });

    for (const mode of ["daily", "training"]) {
      const again = await answer("q", mode);
      expect((await json<{ result: SrsAnswerResult }>(again)).result).toMatchObject({
        correct: true,
        counted: false,
        in_training: true,
        due_date: "2026-12-02",
      });
    }
    expect(readCard("q")).toEqual(advanced);
    expect(sqlite.prepare("SELECT source FROM review_logs ORDER BY rowid").all()).toEqual([
      { source: "training" },
      { source: "retry" },
      { source: "retry" },
    ]);
    const summary = await get<SrsTrainingSummary>("training");
    expect(summary).toMatchObject({ today_remaining: 0, done_today: 1, tomorrow_total: 0 });
    expect(summary.items).toMatchObject([{ question_id: "q", status: "done" }]);
    expect(await get<SrsTrainingCount>("training/count")).toMatchObject({ today_remaining: 0 });
    expect((await get<SrsTrainingQuestions>("training/questions")).questions).toEqual([]);

    vi.setSystemTime(dayEnd + 1);
    expect((await get<SrsTrainingSummary>("training")).items).toMatchObject([
      { question_id: "q", status: "today", reviewed_today: false },
    ]);
    const nextDay = await answer("q", "training");
    expect((await json<{ result: SrsAnswerResult }>(nextDay)).result).toMatchObject({
      counted: true,
      became_mastered: true,
    });
  });

  it("確認クイズの受験で今日カードが変わっていても、今日の復習・特訓の 1 回目は数える", async () => {
    card("q", { training: true, lapses: 2 });
    const quizAttempt = await request(testApp.app, testApp.env, "/api/quiz/quiz/attempt", {
      method: "POST",
      token,
      body: JSON.stringify({ answers: [{ question_id: "q", selected_option_ids: [] }] }),
    });
    expect(quizAttempt.status).toBe(200);
    expect(readCard("q")).toMatchObject({ lapses: 3, last_reviewed_at: evening - 1 });

    const response = await answer("q", "training");
    expect((await json<{ result: SrsAnswerResult }>(response)).result).toMatchObject({
      counted: true,
    });
    expect(readCard("q")).toMatchObject({ last_correct_date: today });
  });
});

describe("特訓の今日の計画 (#424)", () => {
  it("今日の残り・今日は済・明日以降に分けて並べ、出題とバッジは今日の残りだけを数える", async () => {
    const monday = dayStart - 86_400_000;
    card("due-old", { training: true, lapses: 3, due: "2026-11-29" });
    card("due-today", { training: true, lapses: 5 });
    card("retried", { training: true, lapses: 2 });
    log("retried-log", "retried", dayStart + 1, "retry", true);
    card("done", { training: true, lapses: 4, due: "2026-12-02" });
    log("done-log", "done", dayStart + 1, "daily", true);
    card("tomorrow", { training: true, lapses: 2, due: "2026-12-02" });
    card("later", { training: true, lapses: 9, due: "2026-12-04" });
    card("mastered-today", { masteredAt: dayStart + 1 });
    card("mastered-monday", { masteredAt: monday + 1 });
    card("mastered-last-week", { masteredAt: monday - 1 });

    const summary = await get<SrsTrainingSummary>("training");
    expect(summary).toMatchObject({
      today,
      training_total: 6,
      mastered_total: 3,
      today_remaining: 3,
      done_today: 1,
      tomorrow_total: 1,
      mastered_today: 1,
      mastered_this_week: 2,
    });
    expect(
      summary.items.map(({ question_id, status, due_date, reviewed_today }) => ({
        question_id,
        status,
        due_date,
        reviewed_today,
      })),
    ).toEqual([
      { question_id: "due-old", status: "today", due_date: "2026-11-29", reviewed_today: false },
      { question_id: "due-today", status: "today", due_date: today, reviewed_today: false },
      { question_id: "retried", status: "today", due_date: today, reviewed_today: false },
      { question_id: "done", status: "done", due_date: "2026-12-02", reviewed_today: true },
      { question_id: "tomorrow", status: "later", due_date: "2026-12-02", reviewed_today: false },
      { question_id: "later", status: "later", due_date: "2026-12-04", reviewed_today: false },
    ]);
    expect(summary.items[0]).toMatchObject({
      prompt: "due-old",
      quiz_lesson_id: "quiz",
      stage_id: "main",
      lapses: 3,
      streak_days: 1,
      materials: [],
    });
    expect(await get<SrsTrainingCount>("training/count")).toEqual({
      training_total: 6,
      mastered_total: 3,
      today_remaining: 3,
    });
    expect(
      (await get<SrsTrainingQuestions>("training/questions")).questions.map((q) => q.id),
    ).toEqual(["due-old", "due-today", "retried"]);
  });

  it("カードを進めるのは復習と特訓を合わせて 1 日 1 回で、次の学習日にはまた進む", async () => {
    card("q", { training: true, lapses: 2 });
    const first = await answer("q", "training");
    expect((await json<{ result: SrsAnswerResult }>(first)).result).toMatchObject({
      counted: true,
      in_training: true,
      due_date: "2026-12-02",
    });
    const advanced = readCard("q");
    expect(advanced).toMatchObject({ streak_days: 2, last_correct_date: today });

    for (const mode of ["daily", "training"]) {
      const again = await answer("q", mode);
      expect((await json<{ result: SrsAnswerResult }>(again)).result).toMatchObject({
        correct: true,
        counted: false,
        in_training: true,
        due_date: "2026-12-02",
      });
    }
    expect(readCard("q")).toEqual(advanced);
    expect(sqlite.prepare("SELECT source FROM review_logs ORDER BY rowid").all()).toEqual([
      { source: "training" },
      { source: "retry" },
      { source: "retry" },
    ]);
    const summary = await get<SrsTrainingSummary>("training");
    expect(summary).toMatchObject({ today_remaining: 0, done_today: 1, tomorrow_total: 0 });
    expect(summary.items).toMatchObject([{ question_id: "q", status: "done" }]);
    expect(await get<SrsTrainingCount>("training/count")).toMatchObject({ today_remaining: 0 });
    expect((await get<SrsTrainingQuestions>("training/questions")).questions).toEqual([]);

    vi.setSystemTime(dayEnd + 1);
    expect((await get<SrsTrainingSummary>("training")).items).toMatchObject([
      { question_id: "q", status: "today", reviewed_today: false },
    ]);
    const nextDay = await answer("q", "training");
    expect((await json<{ result: SrsAnswerResult }>(nextDay)).result).toMatchObject({
      counted: true,
      became_mastered: true,
    });
  });

  it("確認クイズの受験で今日カードが変わっていても、今日の復習・特訓の 1 回目は数える", async () => {
    card("q", { training: true, lapses: 2 });
    const quizAttempt = await request(testApp.app, testApp.env, "/api/quiz/quiz/attempt", {
      method: "POST",
      token,
      body: JSON.stringify({ answers: [{ question_id: "q", selected_option_ids: [] }] }),
    });
    expect(quizAttempt.status).toBe(200);
    expect(readCard("q")).toMatchObject({ lapses: 3, last_reviewed_at: evening - 1 });

    const response = await answer("q", "training");
    expect((await json<{ result: SrsAnswerResult }>(response)).result).toMatchObject({
      counted: true,
    });
    expect(readCard("q")).toMatchObject({ last_correct_date: today });
  });
});
