import { describe, expect, it } from "vitest";

import type { BookSummary } from "@stella/shared/books/book-api";
import type { SkillMapMine, SkillMapStageNode } from "@/lib/skill-map-api";

import {
  buildHomeGuide,
  homeGuideStageInput,
  isGuidedStageStep,
  pickBookContinue,
  pickGuidedStage,
  startableStageIds,
} from "./home-guide";
import { buildTodayPlan } from "./today-plan";

const node = (id: string, over: Partial<SkillMapStageNode> = {}): SkillMapStageNode => ({
  id,
  state: "unlocked",
  visibility: "full",
  title: `ステージ ${id}`,
  ...over,
});

const ACTIVE = {
  stageTitle: "JavaScript 入門",
  nextLessonTitle: "変数と型",
  remainingLessons: 5,
};

const base = {
  plan: buildTodayPlan({ srsDueCount: 0 }),
  hasEnrollment: true,
  hasVisibleExtra: false,
  activeWithoutLesson: false,
  startableStageIds: [] as string[],
  stageAudienceById: {} as Record<string, SkillMapStageNode["audience"]>,
  reviewDone: false,
};

describe("startableStageIds", () => {
  it("サーバの順を保ち、解放済みで名前の見える星だけを返す", () => {
    const nodes = [
      node("a"),
      node("b", { state: "locked" }),
      node("c", { visibility: "fog", title: undefined }),
      node("d", { state: "cleared" }),
      node("e"),
    ];
    expect(startableStageIds(nodes, ["e", "b", "c", "d", "a"], null)).toEqual(["e", "a"]);
  });

  it("進行中の星と、応答に無い星は返さない", () => {
    const nodes = [node("a"), node("b")];
    expect(startableStageIds(nodes, ["a", "x", "b"], "a")).toEqual(["b"]);
  });

  it("上限なしで全部返し、重複は 1 つにする", () => {
    const ids = Array.from({ length: 10 }, (_, i) => `s${i}`);
    const nodes = ids.map((id) => node(id));
    expect(startableStageIds(nodes, ["s0", ...ids], null)).toEqual(ids);
  });
});

describe("buildHomeGuide", () => {
  it("案内されたステージの開始は復習と見直しの間に置き、準備と選択も残す", () => {
    const plan = buildTodayPlan({
      srsDueCount: 3,
      srsSlot: "evening",
      recentMiss: { kind: "submission", title: "再提出になった課題" },
    });
    const guide = buildHomeGuide({
      ...base,
      plan,
      guidedStage: {
        stage_id: "guided",
        title: "案内されたステージ",
        status: "available",
        source_name: null,
        message: null,
        due_at: null,
        prerequisite_titles: [],
        progress: { unit: "tasks", passed: 0, total: 1 },
      },
      startableStageIds: ["next"],
      connectedVscode: false,
      firstStageStarted: false,
    });
    expect(guide.steps[0]).toMatchObject({ kind: "plan", item: { title: "夜の復習 3 問" } });
    expect(guide.steps.map((step) => (step.kind === "plan" ? step.item.kind : step.kind))).toEqual([
      "review",
      "start-guided",
      "setup-vscode",
      "miss",
      "choose",
    ]);
  });

  it("期限や案内元がなくても受講中の Extra の続きへ案内する", () => {
    const guidedStage = pickGuidedStage(
      [
        {
          stage_id: "extra",
          title: ACTIVE.stageTitle,
          status: "in-progress",
          source_name: null,
          message: null,
          due_at: null,
          prerequisite_titles: [],
          progress: { unit: "tasks", passed: 0, total: 1 },
        },
      ],
      null,
    );
    expect(guidedStage?.stage_id).toBe("extra");
    const guide = buildHomeGuide({
      ...base,
      hasEnrollment: false,
      guidedStage,
      plan: buildTodayPlan({ srsDueCount: 0, activeStage: ACTIVE }),
      startableStageIds: ["basic"],
    });
    expect(guide.steps[0]).toMatchObject({ kind: "plan", item: { kind: "lesson" } });
    expect(guidedStage && isGuidedStageStep(guide.steps[0], guidedStage)).toBe(true);
  });

  it("今日のプランの順をそのまま手順にする (先頭が「次にやること」)", () => {
    const guide = buildHomeGuide({
      ...base,
      plan: buildTodayPlan({ srsDueCount: 6, activeStage: ACTIVE }),
      startableStageIds: ["x"],
    });
    expect(guide.steps.map((s) => (s.kind === "plan" ? s.item.kind : s.kind))).toEqual([
      "review",
      "lesson",
    ]);
  });

  it("続きのレッスンがあるうちは、ステージの一覧を出さない (1 つに絞る)", () => {
    const guide = buildHomeGuide({
      ...base,
      plan: buildTodayPlan({ srsDueCount: 0, activeStage: ACTIVE }),
      startableStageIds: ["x", "y"],
    });
    expect(guide.steps.some((s) => s.kind === "choose")).toBe(false);
  });

  it("受講 0 件で Basic が 1 つだけなら、その星を始める案内が最初の一手になる", () => {
    const guide = buildHomeGuide({
      ...base,
      hasEnrollment: false,
      startableStageIds: ["root"],
    });
    expect(guide.steps).toEqual([{ kind: "first-stage", stageId: "root" }]);
  });

  it("受講 0 件で始められる Basic が 1 つでも、盤面に鍵の付いた Extra があればツリーから選ぶ", () => {
    const nodes = [node("root"), node("extra", { audience: "granted", state: "locked" })];
    const guide = buildHomeGuide({
      ...base,
      hasEnrollment: false,
      hasVisibleExtra: nodes.some((node) => node.audience === "granted"),
      startableStageIds: startableStageIds(nodes, ["root", "extra"], null),
      stageAudienceById: Object.fromEntries(nodes.map((node) => [node.id, node.audience])),
    });
    expect(guide.steps).toEqual([{ kind: "choose", welcome: true, stageIds: ["root"] }]);
  });

  it("受講 0 件でも Basic と Extra が 1 つずつなら、ツリーから選ぶ", () => {
    const guide = buildHomeGuide({
      ...base,
      hasEnrollment: false,
      startableStageIds: ["root", "extra"],
      stageAudienceById: { root: undefined, extra: "granted" },
    });
    expect(guide.steps).toEqual([{ kind: "choose", welcome: true, stageIds: ["root", "extra"] }]);
  });

  it("受講 0 件でも Basic が 2 つなら、ツリーから選ぶ", () => {
    const guide = buildHomeGuide({
      ...base,
      hasEnrollment: false,
      startableStageIds: ["root", "other"],
      stageAudienceById: { root: undefined, other: undefined },
    });
    expect(guide.steps).toEqual([{ kind: "choose", welcome: true, stageIds: ["root", "other"] }]);
  });

  it("受講 0 件でも Extra だけなら、ツリーから選ぶ", () => {
    const guide = buildHomeGuide({
      ...base,
      hasEnrollment: false,
      startableStageIds: ["extra"],
      stageAudienceById: { extra: "granted" },
    });
    expect(guide.steps).toEqual([{ kind: "choose", welcome: true, stageIds: ["extra"] }]);
  });

  it("受講があれば Basic が 1 つだけでも初回の案内は出さない", () => {
    const guide = buildHomeGuide({ ...base, startableStageIds: ["root"] });
    expect(guide.steps).toEqual([{ kind: "choose", welcome: false, stageIds: ["root"] }]);
  });

  it("受講 0 件で復習があるときも、最初のステージを始める案内を先にする", () => {
    const plan = buildTodayPlan({ srsDueCount: 3 });
    const guide = buildHomeGuide({
      ...base,
      hasEnrollment: false,
      plan,
      startableStageIds: ["root"],
    });
    expect(guide.steps).toEqual([
      { kind: "first-stage", stageId: "root" },
      ...plan.items.map((item) => ({ kind: "plan", item })),
    ]);
  });

  it("レッスンが尽きた進行中のステージは、仕上げを確かめてから次の星へ", () => {
    const guide = buildHomeGuide({
      ...base,
      activeWithoutLesson: true,
      startableStageIds: ["next"],
    });
    expect(guide.steps).toEqual([
      { kind: "wrapup" },
      { kind: "choose", welcome: false, stageIds: ["next"] },
    ]);
  });

  it("復習だけが残っている日も、ステージの一覧は後ろに続く", () => {
    const guide = buildHomeGuide({
      ...base,
      plan: buildTodayPlan({ srsDueCount: 3 }),
      startableStageIds: ["next"],
    });
    expect(guide.steps.map((s) => s.kind)).toEqual(["plan", "choose"]);
  });

  it("何も無い日は空の手順と、言い分けだけを返す", () => {
    expect(buildHomeGuide(base)).toEqual({ steps: [], idle: "empty" });
    expect(buildHomeGuide({ ...base, reviewDone: true })).toEqual({ steps: [], idle: "done" });
  });
});

describe("クリアした現在地の続き", () => {
  const guidedStage = {
    stage_id: "next",
    title: "続きのステージ",
    status: "available",
    source_name: null,
    message: null,
    due_at: null,
    prerequisite_titles: [],
    progress: { unit: "tasks", passed: 0, total: 1 },
  } as const;
  const plan = buildTodayPlan({ srsDueCount: 3 });
  const continuation = { kind: "continue-stage", stageId: "next" };

  it("復習と案内より先に出し、VS Code の準備の位置を保ち、選択肢の重複を除く", () => {
    const input = {
      ...base,
      plan,
      guidedStage: { ...guidedStage, stage_id: "guided", prerequisite_titles: [] },
      startableStageIds: ["next", "other"],
      connectedVscode: false,
      firstStageStarted: false,
    };
    const legacy = buildHomeGuide(input);
    expect(legacy.steps.map((step) => step.kind)).toEqual([
      "plan",
      "start-guided",
      "setup-vscode",
      "choose",
    ]);
    expect(buildHomeGuide({ ...input, continuationStageId: "next" }).steps).toEqual([
      continuation,
      ...legacy.steps.slice(0, -1),
      { kind: "choose", welcome: false, stageIds: ["other"] },
    ]);
  });

  it("同じステージの案内された開始と空になった選択肢を除く", () => {
    const guide = buildHomeGuide({
      ...base,
      plan,
      guidedStage: { ...guidedStage, prerequisite_titles: [] },
      startableStageIds: ["next"],
      continuationStageId: "next",
      connectedVscode: false,
      firstStageStarted: false,
    });
    expect(guide.steps).toEqual([
      continuation,
      { kind: "plan", item: plan.items[0] },
      { kind: "setup-vscode" },
    ]);
  });

  it("同じステージの初回案内を除く", () => {
    const guide = buildHomeGuide({
      ...base,
      plan,
      hasEnrollment: false,
      startableStageIds: ["next"],
      continuationStageId: "next",
    });
    expect(guide.steps).toEqual([continuation, { kind: "plan", item: plan.items[0] }]);
  });

  it("地図上で表示できる解放済みのステージだけを渡す", () => {
    const map: SkillMapMine = {
      stages: [],
      active_stage_id: null,
      active_stage_source: "derived",
      continuation_stage_id: "next",
      next_stage_ids: [],
      cleared_count: 1,
      focus_bonus: { streak_days: 0, multiplier: 1, next_tier_days: null, next_multiplier: null },
      generated_at: "2026-11-29T00:00:00Z",
    };
    const next = node("next");
    expect(homeGuideStageInput(map, [next]).continuationStageId).toBe("next");
    expect(
      homeGuideStageInput({ ...map, continuation_stage_id: undefined }, [next]).continuationStageId,
    ).toBeUndefined();
    for (const stages of [
      [],
      [node("next", { state: "locked" })],
      [node("next", { visibility: "fog" })],
      [node("next", { title: undefined })],
    ]) {
      expect(homeGuideStageInput(map, stages).continuationStageId).toBeUndefined();
    }
  });
});

describe("VS Code の準備の案内", () => {
  const setup = { ...base, connectedVscode: false, firstStageStarted: false };
  it("今日のプランの先頭を保ち、そのあとの先頭に入れる", () => {
    const guide = buildHomeGuide({
      ...setup,
      plan: buildTodayPlan({ srsDueCount: 6, activeStage: ACTIVE }),
    });
    expect(guide.steps.map((step) => step.kind)).toEqual(["plan", "setup-vscode", "plan"]);
  });
  it.each([
    { connectedVscode: true },
    { hasEnrollment: false },
    { firstStageStarted: true },
    { connectedVscode: undefined },
    { firstStageStarted: undefined },
  ])("条件を満たさない・取得失敗なら出さない: %o", (override) => {
    expect(
      buildHomeGuide({ ...setup, ...override }).steps.some((step) => step.kind === "setup-vscode"),
    ).toBe(false);
  });
  it("プランが無いときにも準備を案内する", () => {
    expect(buildHomeGuide(setup).steps).toEqual([{ kind: "setup-vscode" }]);
  });
});

it("案内されたステージだけを始めた人にも、最初の研修とVS Codeの準備を並べる", () => {
  const input = {
    ...base,
    hasEnrollment: false,
    hasAnyEnrollment: true,
    connectedVscode: false,
    firstStageStarted: false,
    startableStageIds: ["sample-basic"],
  };
  expect(buildHomeGuide(input).steps).toEqual([
    { kind: "first-stage", stageId: "sample-basic" },
    { kind: "setup-vscode" },
  ]);
});

describe("本の続き", () => {
  const book = (id: string, over: Partial<BookSummary> = {}): BookSummary => ({
    id,
    title: `本 ${id}`,
    authors: [],
    chapterCount: 5,
    passedChapterCount: 2,
    nextChapter: { id: `${id}-c3`, key: "c3", title: "第3章" },
    nextChapterNumber: 3,
    lastOpenedAt: "2026-12-01T00:00:00.000Z",
    reviewEnabled: true,
    updatedAt: "2026-11-01T00:00:00.000Z",
    ...over,
  });

  it("読了した本と、まだ開いていない本は選ばず、最後に開いた 1 冊を選ぶ", () => {
    expect(
      pickBookContinue([
        book("done", { nextChapter: null, nextChapterNumber: undefined }),
        book("new", { lastOpenedAt: null }),
        book("old"),
        book("recent", { lastOpenedAt: "2026-12-05T00:00:00.000Z" }),
      ]),
    ).toEqual({ bookId: "recent", title: "本 recent", chapterId: "recent-c3", chapterNumber: 3 });
    expect(pickBookContinue([])).toBeUndefined();
  });

  it("古い API の応答 (lastOpenedAt なし) は更新日時の新しい本を選ぶ", () => {
    expect(
      pickBookContinue([
        book("a", { lastOpenedAt: undefined, updatedAt: "2026-12-02T00:00:00.000Z" }),
        book("b", { lastOpenedAt: undefined, updatedAt: "2026-12-03T00:00:00.000Z" }),
      ])?.bookId,
    ).toBe("b");
  });

  it("lastOpenedAt も nextChapterNumber も無い古い API の応答でも本の続きを出す", () => {
    expect(
      pickBookContinue([
        book("old-api", {
          lastOpenedAt: undefined,
          nextChapterNumber: undefined,
          updatedAt: "2026-12-03T00:00:00.000Z",
        }),
      ]),
    ).toEqual({
      bookId: "old-api",
      title: "本 old-api",
      chapterId: "old-api-c3",
      chapterNumber: undefined,
    });
  });

  it("ほかの手順の最後に 1 行だけ足し、主ボタンの手順にはしない", () => {
    const bookContinue = { bookId: "b", title: "本", chapterId: "c", chapterNumber: 2 };
    const withPlan = buildHomeGuide({
      ...base,
      plan: buildTodayPlan({ srsDueCount: 3, activeStage: ACTIVE }),
      bookContinue,
    });
    expect(withPlan.steps.map((step) => step.kind)).toEqual(["plan", "plan", "book-continue"]);
    expect(withPlan.steps[0]?.kind).toBe("plan");
    expect(buildHomeGuide({ ...base, bookContinue }).steps).toEqual([]);
    expect(
      buildHomeGuide({
        ...base,
        plan: buildTodayPlan({ srsDueCount: 3, activeStage: ACTIVE }),
      }).steps.some((step) => step.kind === "book-continue"),
    ).toBe(false);
  });
});
