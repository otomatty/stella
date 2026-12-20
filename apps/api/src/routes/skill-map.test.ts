/**
 * Phase 1 — スキルツリー / スキルプロフィール API の route テスト。
 *
 * 見ているのは **API 境界の責務** だけ:
 *   - 認証されていなければ通さない
 *   - 呼び出した本人の caller で評価器を回す
 *   - 視界に応じて伏せる (locked に到達説明を返さない / fog に slug や解放条件を返さない)
 *
 * グラフ評価そのものは `@stella/shared/skill-map` のユニットテストが持つので、
 * ここでは D1 の読み出し (`lib/skill-map-data.js`) をモックして固定の入力を流す。
 */

import { Hono } from "hono";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { evaluateSkillMap } from "@stella/shared/skill-map/evaluate";
import { addStudyDays, toStudyDate } from "@stella/shared/study/activity";

import { getDb } from "../db/client.js";
import {
  enrollments,
  learnerFocus,
  lessonProgress,
  lessons,
  profiles,
  sections,
  stageGrants,
  stages,
  tenants,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { ApiError, getCaller, type Caller } from "../lib/authz.js";
import {
  loadFocusCompletions,
  loadSkillMapSource,
  loadSkillProfileCounts,
  loadStaffSkillMapRows,
  loadStudyDays,
  wantsDevReveal,
} from "../lib/skill-map-data.js";
import type { StaffSkillMapStageRow } from "../lib/skill-map-data.js";
import {
  loadStageContentSummaries,
  type StageContentSummary,
} from "../lib/stage-content-summary.js";
import { json, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import {
  skillMapRoute,
  type SkillMapStagePayload as StagePayload,
  type StaffSkillMapStagePayload,
} from "./skill-map.js";

vi.mock("@stella/shared/skill-map/evaluate", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@stella/shared/skill-map/evaluate")>();
  return { ...actual, evaluateSkillMap: vi.fn(actual.evaluateSkillMap) };
});

vi.mock("../lib/placement.js", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../lib/placement.js")>()),
  loadPlacementStates: vi.fn().mockResolvedValue([]),
}));

vi.mock("../lib/stage-content-summary.js", () => ({
  loadStageContentSummaries: vi.fn(),
}));

const CONTENT_SUMMARY: StageContentSummary = {
  units: 2,
  videos: 3,
  texts: 4,
  knowledgeQuestions: 5,
  tasks: 6,
  problems: 7,
  runners: ["ts-test"],
  plannedHours: 2.5,
};
const CONTENT_PAYLOAD = {
  units: 2,
  videos: 3,
  texts: 4,
  knowledge_questions: 5,
  tasks: 6,
  problems: 7,
  runners: ["ts-test"],
  planned_hours: 2.5,
};

// 修了条件の自動判定 (/mine の入口で走るバックフィル)。このファイルの関心は視界の
// 秘匿なので、常に「新しくクリアなし」。判定そのものは lib 側のテストが持つ。
vi.mock("../lib/stage-auto-complete.js", () => ({
  autoCompleteEligibleStages: vi.fn(async () => []),
}));

vi.mock("../lib/stage-offers.js", () => ({
  acquireAutoStageOffers: vi.fn().mockResolvedValue(undefined),
}));

vi.mock("../lib/skill-map-data.js", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../lib/skill-map-data.js")>()),
  // 開発モードはテストでは常に無効 (本番挙動を検証する)。個別の describe で true にする。
  isDevMode: vi.fn(() => false),
  shouldRevealDevMap: vi.fn(() => false),
  wantsDevReveal: vi.fn(() => false),
  loadSkillMapSource: vi.fn(),
  loadSkillProfileCounts: vi.fn(),
  loadStudyDays: vi.fn(),
  // Phase 2 で足した口。このファイルは読み出し側だけを見るので、既定は「材料なし」。
  loadFocusCompletions: vi.fn(),
  loadEnrolledStageIds: vi.fn(),
  loadFocusStageId: vi.fn(),
  saveFocusStageId: vi.fn(),
  loadStaffSkillMapRows: vi.fn(),
}));

const CALLER: Caller = {
  id: "seed-learner",
  role: "student",
  name: "受講者",
  email: null,
};

vi.mock("../lib/authz.js", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../lib/authz.js")>();
  return {
    ...actual,
    getCaller: vi.fn(async (c: { req: { header: (name: string) => string | undefined } }) => {
      const header = c.req.header("Authorization") ?? "";
      if (!header.startsWith("Bearer ")) {
        throw new actual.ApiError("Authorization ヘッダが必要です", 401);
      }
      return { caller: CALLER, db: {} };
    }),
  };
});

const app = new Hono<{ Bindings: Env }>().route("/", skillMapRoute);
const env = {} as Env;

/** 既定は現行 web の `tiers=8` (SQL実践までの島)。 */
const get = (path: string, auth = true) =>
  app.request(
    `${path}${path.includes("?") ? "&" : "?"}tiers=8`,
    auth ? { headers: { Authorization: "Bearer test" } } : {},
    env,
  );

/** 段を知らない画面 (デプロイ途中の旧 bundle / 開いたままの古いタブ)。 */
const getLegacy = (path: string) =>
  app.request(path, { headers: { Authorization: "Bearer test" } }, env);

/** `tiers=2` までを知る画面 (DevOps 島を島として描けない)。 */
const getTiers2 = (path: string) =>
  app.request(`${path}?tiers=2`, { headers: { Authorization: "Bearer test" } }, env);

/** `tiers=3` までを知る画面 (Anthropic認定資格の島を島として描けない)。 */
const getTiers3 = (path: string) =>
  app.request(`${path}?tiers=3`, { headers: { Authorization: "Bearer test" } }, env);

/** `tiers=4` までを知る画面 (Python の島を島として描けない)。 */
const getTiers4 = (path: string) =>
  app.request(`${path}?tiers=4`, { headers: { Authorization: "Bearer test" } }, env);

/** Python までを島として描ける画面。 */
const getTiers5 = (path: string) =>
  app.request(`${path}?tiers=5`, { headers: { Authorization: "Bearer test" } }, env);

/** 退役した島の版を申告する旧画面。 */
const getTiers6 = (path: string) =>
  app.request(`${path}?tiers=6`, { headers: { Authorization: "Bearer test" } }, env);

/**
 * 一本道 a → b → c → d → e → f。a はクリア済みなので、視界の起点は a (cleared) と
 * b (unlocked)。そこから c = 1 歩 (full) / d = 2 歩 (edge = 線だけ) / e = 3 歩 (hidden) /
 * f = 4 歩 (hidden = 応答に載らない)。
 * c は full なのに locked — 到達説明を伏せるのが視界ではなく状態で決まることの実例。
 */
function lineSource() {
  const stage = (slug: string, prerequisites: string[]) => ({
    id: `id-${slug}`,
    slug,
    title: `${slug} のステージ`,
    prerequisites,
    canDo: `${slug} ができる`,
    theme: "テーマ",
    category: "プログラミング",
    iconPath: `tenant/ses/courses/${slug}/icon-abcd1234.svg`,
  });
  return {
    stages: [
      stage("a", []),
      stage("b", ["a"]),
      stage("c", ["b"]),
      stage("d", ["c"]),
      stage("e", ["d"]),
      stage("f", ["e"]),
    ],
    clearedStageIds: new Set(["id-a"]),
    activeStageId: undefined,
  };
}

async function fetchStages(): Promise<Map<string, StagePayload>> {
  const res = await get("/api/skill-map/mine");
  expect(res.status).toBe(200);
  const body = (await res.json()) as { skill_map: { stages: StagePayload[] } };
  return new Map(body.skill_map.stages.map((s) => [s.id, s]));
}

beforeEach(() => {
  CALLER.role = "student";
  vi.mocked(loadStageContentSummaries).mockReset().mockResolvedValue(new Map());
  vi.mocked(wantsDevReveal).mockReturnValue(false);
  vi.mocked(loadSkillMapSource).mockResolvedValue(lineSource());
  vi.mocked(loadSkillProfileCounts).mockResolvedValue({
    completedLessons: 4,
    passedQuizzes: 2,
    clearedStages: 1,
    passedReadingQuizzes: 0,
    completedBooks: 0,
  });
  vi.mocked(loadStudyDays).mockResolvedValue([]);
  vi.mocked(loadFocusCompletions).mockResolvedValue([]);
});

describe("GET /api/skill-map/mine", () => {
  it("認証が無ければ 401", async () => {
    const res = await get("/api/skill-map/mine", false);
    expect(res.status).toBe(401);
  });

  it("届く範囲の星だけを状態と視界つきで返す (3 歩以上先は配列ごと落とす)", async () => {
    const stages = await fetchStages();
    // カタログは 6 星だが、3 歩以上先 (e・f) は応答に現れない。
    expect(stages.size).toBe(4);
    expect(stages.get("id-a")?.state).toBe("cleared");
    expect(stages.get("id-b")?.state).toBe("unlocked");
    expect(stages.get("id-c")?.state).toBe("locked");
    expect(stages.get("id-c")?.visibility).toBe("full");
    expect(stages.get("id-d")?.visibility).toBe("edge");
    expect(stages.get("id-e")).toBeUndefined();
    expect(stages.get("id-f")).toBeUndefined();
  });

  it.each([false, true])("解放済みの full にだけ教材の集計を返す (開発者表示 %s)", async (dev) => {
    const source = lineSource();
    const evaluated = evaluateSkillMap(source);
    // 現行の評価器が通常返さない互換用の段も、応答で秘匿する。
    evaluated.visibility.set("id-e", "fog");
    vi.mocked(evaluateSkillMap).mockReturnValueOnce(evaluated);
    vi.mocked(wantsDevReveal).mockReturnValue(dev);
    vi.mocked(loadStageContentSummaries).mockResolvedValue(
      new Map(source.stages.map(({ id }) => [id, CONTENT_SUMMARY])),
    );

    const stages = await fetchStages();

    expect(stages.get("id-a")?.content).toEqual(CONTENT_PAYLOAD);
    expect(stages.get("id-b")?.content).toEqual(CONTENT_PAYLOAD);
    expect(stages.get("id-c")).toMatchObject({ state: "locked", visibility: "full" });
    expect(stages.get("id-d")?.visibility).toBe("edge");
    expect(stages.get("id-e")?.visibility).toBe("fog");
    const stagesWithContent = [...stages.values()].filter((stage) => "content" in stage);
    expect(stagesWithContent.map((stage) => stage.id)).toEqual(["id-a", "id-b"]);
    expect(loadStageContentSummaries).toHaveBeenCalledExactlyOnceWith(expect.anything(), [
      "id-a",
      "id-b",
    ]);
  });

  it("教材の集計に失敗しても content を省いて 200 を返す", async () => {
    const error = new Error("summary failed");
    vi.mocked(loadStageContentSummaries).mockRejectedValueOnce(error);
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    try {
      const stages = await fetchStages();

      expect(stages.get("id-b")?.state).toBe("unlocked");
      for (const stage of stages.values()) expect(stage).not.toHaveProperty("content");
      expect(log).toHaveBeenCalledWith("[skill-map] 教材の集計に失敗しました", error);
    } finally {
      log.mockRestore();
    }
  });

  it("開発ラボG の 00章は前提のクリア前から見え、未到達の章は開発者表示にだけ載せる", async () => {
    const labStage = (slug: string, prerequisite: string) => ({
      id: slug,
      slug,
      title: slug,
      category: "開発ラボG",
      prerequisites: [prerequisite],
      audience: "granted" as const,
    });
    const ch00 = "devlab-ts-ch00";
    const ch01 = "devlab-ts-ch01";
    const ch02 = "devlab-ts-ch02";
    const parallelChapter = "devlab-ts-test-parallel";
    const basics = "dev-env-basics";
    const source = {
      stages: [
        { id: basics, slug: basics, title: "STELLAの使い方", category: "基礎", prerequisites: [] },
        labStage(ch00, basics),
        labStage(ch01, ch00),
        labStage(ch02, ch01),
        labStage(parallelChapter, ch00),
      ],
    };
    vi.mocked(loadSkillMapSource).mockResolvedValue({ ...source, clearedStageIds: new Set() });
    const initial = await get("/api/skill-map/mine");
    expect(initial.status).toBe(200);
    expect(await initial.json()).toMatchObject({
      skill_map: {
        stages: [
          expect.objectContaining({ id: basics }),
          expect.objectContaining({
            id: ch00,
            state: "locked",
            visibility: "full",
            parent_id: basics,
            lock_reasons: ["STELLAの使い方"],
          }),
        ],
        next_stage_ids: [basics],
        unguided_next_stage_ids: [basics],
      },
    });

    vi.mocked(loadSkillMapSource).mockResolvedValue({
      ...source,
      clearedStageIds: new Set(),
      enrolledStageIds: new Set([basics, ch00]),
      activeStageId: basics,
    });
    const enrolled = await fetchStages();
    expect(enrolled.get(ch00)).toMatchObject({
      state: "unlocked",
      visibility: "full",
      enrolled: true,
    });
    expect(enrolled.get(ch00)).not.toHaveProperty("lock_reasons");
    expect(
      [...enrolled.values()].filter(({ state }) => state === "active").map(({ id }) => id),
    ).toEqual([basics]);

    vi.mocked(loadSkillMapSource).mockResolvedValue({
      ...source,
      clearedStageIds: new Set([basics]),
    });
    const afterBasics = await fetchStages();
    expect([...afterBasics.keys()]).toEqual([basics, ch00]);
    expect(afterBasics.get(ch00)).toMatchObject({ state: "unlocked", visibility: "full" });

    vi.mocked(loadSkillMapSource).mockResolvedValue({
      ...source,
      clearedStageIds: new Set([basics, ch00]),
      unlockedStageIds: new Set([ch02]),
    });

    const res = await get("/api/skill-map/mine");
    expect(res.status).toBe(200);
    const { skill_map: map } = (await res.json()) as {
      skill_map: { stages: StagePayload[]; next_stage_ids: string[]; stage_count: number };
    };
    expect(map.stages.map((s) => s.id)).toEqual([basics, ch00, ch01, parallelChapter]);
    expect(map.next_stage_ids).not.toContain(ch02);
    expect(map.stage_count).toBe(5);

    vi.mocked(wantsDevReveal).mockReturnValue(true);
    const devStages = await fetchStages();
    expect(devStages.get(ch02)).toMatchObject({
      visibility: "hidden",
      slug: ch02,
      parent_id: ch01,
    });
  });

  it("段を申告しない画面には幽霊ノードを配らない (旧画面が誤描画しないように)", async () => {
    const res = await getLegacy("/api/skill-map/mine");
    const body = (await res.json()) as { skill_map: { stages: StagePayload[] } };
    const stages = new Map(body.skill_map.stages.map((stage) => [stage.id, stage]));
    // 名前のある星 (0〜1 歩) はそのまま。旧画面は今までどおりこれだけを描く。
    expect(stages.get("id-c")?.visibility).toBe("full");
    expect(stages.get("id-d")).toBeUndefined();
    // 旧画面は 2 歩先を普通の星として描くため、応答から外す。
    expect(stages.get("id-e")).toBeUndefined();
    expect(stages.get("id-f")).toBeUndefined();
  });

  it("DevOps 島は島として描ける画面にだけ配る (旧 layout が本土に混ぜないように)", async () => {
    const stage = (slug: string, category: string, prerequisites: string[]) => ({
      id: `id-${slug}`,
      slug,
      title: slug,
      category,
      prerequisites,
      theme: category === "DevOps" ? "開発と運用をつなぐ" : "サーバーとデータの基盤",
    });
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      stages: [
        stage("python-basics", "バックエンド", ["typescript-node-basics"]),
        stage("devops-basics", "DevOps", ["python-basics"]),
      ],
      clearedStageIds: new Set(["id-python-basics"]),
      activeStageId: undefined,
    });
    const idsOf = async (res: Response) => {
      const body = (await res.json()) as { skill_map: { stages: StagePayload[] } };
      return body.skill_map.stages.map((row) => row.id).sort();
    };
    expect(await idsOf(await getLegacy("/api/skill-map/mine"))).toEqual(["id-python-basics"]);
    expect(await idsOf(await getTiers2("/api/skill-map/mine"))).toEqual(["id-python-basics"]);
    expect(await idsOf(await get("/api/skill-map/mine"))).toEqual(
      ["id-devops-basics", "id-python-basics"].sort(),
    );
  });

  it("Anthropic認定資格の島は島として描ける画面にだけ配る", async () => {
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      stages: [
        {
          id: "id-dev-env-basics",
          slug: "dev-env-basics",
          title: "dev-env-basics",
          category: "基礎",
          prerequisites: [],
          theme: "開発を始める力",
        },
        {
          id: "id-claude-developer-foundations",
          slug: "claude-developer-foundations",
          title: "claude-developer-foundations",
          category: "Anthropic認定資格",
          prerequisites: ["dev-env-basics"],
          theme: "資格で示すAI開発力",
        },
      ],
      clearedStageIds: new Set(["id-dev-env-basics"]),
      activeStageId: undefined,
    });
    const idsOf = async (res: Response) => {
      const body = (await res.json()) as { skill_map: { stages: StagePayload[] } };
      return body.skill_map.stages.map((row) => row.id).sort();
    };
    expect(await idsOf(await getTiers3("/api/skill-map/mine"))).toEqual(["id-dev-env-basics"]);
    expect(await idsOf(await getLegacy("/api/skill-map/mine"))).toEqual(["id-dev-env-basics"]);
    expect(await idsOf(await get("/api/skill-map/mine"))).toEqual(
      ["id-claude-developer-foundations", "id-dev-env-basics"].sort(),
    );
  });

  it("Python の島は島として描ける画面にだけ配る", async () => {
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      stages: [
        {
          id: "id-node-api-basics",
          slug: "node-api-basics",
          title: "node-api-basics",
          category: "バックエンド",
          prerequisites: [],
          theme: "サーバーとデータの基盤",
        },
        {
          id: "id-python-basics",
          slug: "python-basics",
          title: "python-basics",
          category: "Python",
          prerequisites: ["node-api-basics"],
          theme: "Python とテストの力",
        },
      ],
      clearedStageIds: new Set(["id-node-api-basics"]),
      activeStageId: undefined,
    });
    const idsOf = async (res: Response) => {
      const body = (await res.json()) as { skill_map: { stages: StagePayload[] } };
      return body.skill_map.stages.map((row) => row.id).sort();
    };
    expect(await idsOf(await getTiers4("/api/skill-map/mine"))).toEqual(["id-node-api-basics"]);
    expect(await idsOf(await getLegacy("/api/skill-map/mine"))).toEqual(["id-node-api-basics"]);
    expect(await idsOf(await get("/api/skill-map/mine"))).toEqual(
      ["id-node-api-basics", "id-python-basics"].sort(),
    );
  });

  it("画面が描ける版のコースだけを配る", async () => {
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      stages: [
        {
          id: "id-dev-env-basics",
          slug: "dev-env-basics",
          title: "dev-env-basics",
          category: "基礎",
          prerequisites: [],
          theme: "開発を始める力",
        },
        {
          id: "id-python-basics",
          slug: "python-basics",
          title: "python-basics",
          category: "Python",
          prerequisites: ["dev-env-basics"],
          theme: "Python とテストの力",
        },
        {
          id: "id-devlab-ts-ch00",
          slug: "devlab-ts-ch00",
          title: "devlab-ts-ch00",
          category: "開発ラボG",
          prerequisites: ["dev-env-basics"],
          theme: "選考の課題",
        },
        {
          id: "id-sql-select",
          slug: "sql-select",
          title: "01 SQL超入門",
          category: "SQL実践",
          prerequisites: ["dev-env-basics"],
          theme: "SQLで仕事のデータを扱う",
        },
      ],
      clearedStageIds: new Set(["id-dev-env-basics"]),
      activeStageId: undefined,
    });
    const idsOf = async (res: Response) => {
      const body = (await res.json()) as { skill_map: { stages: StagePayload[] } };
      return body.skill_map.stages.map((row) => row.id).sort();
    };
    const path = "/api/skill-map/mine";
    expect(await idsOf(await getLegacy(path))).toEqual(["id-dev-env-basics"]);
    const pythonStages = ["id-dev-env-basics", "id-python-basics"];
    expect(await idsOf(await getTiers5(path))).toEqual(pythonStages);
    expect(await idsOf(await getTiers6(path))).toEqual(pythonStages);
    const labStages = ["id-dev-env-basics", "id-devlab-ts-ch00", "id-python-basics"];
    const previous = await app.request(
      `${path}?tiers=7`,
      {
        headers: { Authorization: "Bearer test" },
      },
      env,
    );
    expect(await idsOf(previous)).toEqual(labStages);
    expect(await idsOf(await get(path))).toEqual([...labStages, "id-sql-select"]);
  });

  it("旧画面の修了数は配った星だけ数える (落とした島のクリアを混ぜない)", async () => {
    const stage = (slug: string, category: string, prerequisites: string[]) => ({
      id: `id-${slug}`,
      slug,
      title: slug,
      category,
      prerequisites,
      theme: category === "DevOps" ? "開発と運用をつなぐ" : "サーバーとデータの基盤",
    });
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      stages: [
        stage("python-basics", "バックエンド", ["typescript-node-basics"]),
        stage("devops-basics", "DevOps", ["python-basics"]),
      ],
      // 新画面で DevOps までクリアしたあと、古いタブが再取得する状況。
      clearedStageIds: new Set(["id-python-basics", "id-devops-basics"]),
      activeStageId: undefined,
    });
    const countsOf = async (res: Response) => {
      const body = (await res.json()) as {
        skill_map: { stage_count: number; cleared_count: number };
      };
      return {
        stage_count: body.skill_map.stage_count,
        cleared_count: body.skill_map.cleared_count,
      };
    };
    expect(await countsOf(await getTiers2("/api/skill-map/mine"))).toEqual({
      stage_count: 1,
      cleared_count: 1,
    });
    expect(await countsOf(await getLegacy("/api/skill-map/mine"))).toEqual({
      stage_count: 1,
      cleared_count: 1,
    });
    expect(await countsOf(await get("/api/skill-map/mine"))).toEqual({
      stage_count: 2,
      cleared_count: 2,
    });
  });

  it("修了の分母は視界で落とす前の総数 (進むたびに分母が増えない)", async () => {
    const res = await get("/api/skill-map/mine");
    const body = (await res.json()) as {
      skill_map: { stages: StagePayload[]; stage_count: number };
    };
    expect(body.skill_map.stages).toHaveLength(4);
    expect(body.skill_map.stage_count).toBe(6);
  });

  it("2 歩先は線を引くトポロジだけ (名前もテーマも状態語以上のものも返さない)", async () => {
    const stages = await fetchStages();
    const e = stages.get("id-d");
    expect(e?.visibility).toBe("edge");
    // 線の終点になる座標を盤面が出せるように、親と扇だけは載せる。
    expect(e?.parent_id).toBe("id-c");
    expect(e?.category).toBe("プログラミング");
    // 距離 1 以上は必ず locked なので、状態は何も明かさない。
    expect(e?.state).toBe("locked");
    expect(e?.title).toBeUndefined();
    expect(e?.theme).toBeUndefined();
    expect(e?.slug).toBeUndefined();
    expect(e?.has_icon).toBeUndefined();
    expect(e?.lock_reasons).toBeUndefined();
    expect(Object.keys(e ?? {})).not.toContain("enrolled");
  });

  it("応答に載らない星を指す親 id は付けない (端点の無い線は引けない)", async () => {
    const stages = await fetchStages();
    // f は落としてあるので、その手前 (e) から f への線も張らせない…
    // (e の親は d なので、ここで見るのは「f が居ない」ことそのもの)。
    expect(stages.get("id-f")).toBeUndefined();
    expect([...stages.values()].some((stage) => stage.parent_id === "id-f")).toBe(false);
  });

  it("locked のステージには到達説明を返さない (視界が full でも解放条件だけ)", async () => {
    const stages = await fetchStages();
    const c = stages.get("id-c");
    expect(c?.state).toBe("locked");
    expect(c?.visibility).toBe("full");
    expect(c?.can_do).toBeUndefined();
    expect(c?.lock_reasons).toEqual(["b のステージ"]);
  });

  it("手が届く星にだけ到達説明を返す", async () => {
    const stages = await fetchStages();
    expect(stages.get("id-a")?.can_do).toBe("a ができる");
    expect(stages.get("id-b")?.can_do).toBe("b ができる");
  });

  it("Extra の印は名前を出す段と開発者表示の granted にだけ載せる", async () => {
    const base = lineSource();
    const granted = new Set(["b", "d", "e", "f"]);
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      ...base,
      stages: base.stages.map((stage) =>
        granted.has(stage.slug) ? { ...stage, audience: "granted" as const } : stage,
      ),
    });

    const stages = await fetchStages();
    // full の Extra だけ印が付く。catalog と、霧・edge の Extra には付かない。
    expect(stages.get("id-b")?.audience).toBe("granted");
    expect(stages.get("id-a")?.audience).toBeUndefined();
    expect(stages.get("id-c")?.audience).toBeUndefined();
    expect(Object.keys(stages.get("id-d") ?? {})).not.toContain("audience");
    expect(Object.keys(stages.get("id-e") ?? {})).not.toContain("audience");

    vi.mocked(wantsDevReveal).mockReturnValue(true);
    const revealed = await fetchStages();
    expect(revealed.get("id-b")?.audience).toBe("granted");
    expect(revealed.get("id-d")?.audience).toBe("granted");
    expect(revealed.get("id-e")?.audience).toBe("granted");
    expect(revealed.get("id-f")?.audience).toBe("granted");
    expect(revealed.get("id-a")?.audience).toBeUndefined();
    expect(revealed.get("id-c")?.audience).toBeUndefined();
  });

  it("2 歩先はカテゴリ・前提線まで (名前・slug・到達説明・解放条件は返さない)", async () => {
    const stages = await fetchStages();
    const d = stages.get("id-d");
    expect(d?.visibility).toBe("edge");
    expect(d?.theme).toBeUndefined();
    // 線だけの段なので名前は返さない。
    expect(d?.title).toBeUndefined();
    expect(d?.category).toBe("プログラミング");
    // 線が無いと盤面が深さ = リングを計算できず、先の星が内側に置かれる。
    expect(d?.parent_id).toBe("id-c");
    expect(d?.slug).toBeUndefined();
    expect(d?.can_do).toBeUndefined();
    // 解放条件は 1 歩先まで。2 歩先の「何が要るか」は手前の星が既に語っている。
    expect(d?.lock_reasons).toBeUndefined();
    // アイコンの形はステージの正体を語るので、slug と同じく霧の中に出さない。
    expect(d?.has_icon).toBeUndefined();
    expect(Object.keys(d ?? {})).not.toContain("icon_path");
  });

  it("実施できる full の星にはアイコンがあることだけ載せる (R2 キーは出さない)", async () => {
    const stages = await fetchStages();
    expect(stages.get("id-a")?.has_icon).toBe(true);
    expect(stages.get("id-c")?.has_icon).toBeUndefined();
    expect(stages.get("id-d")?.has_icon).toBeUndefined();
    expect(Object.keys(stages.get("id-a") ?? {})).not.toContain("icon_path");
  });

  it("appearances は霧より先の星にも載せる (slug が無くてもレイアウトが複製できる)", async () => {
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      stages: [
        {
          id: "id-it",
          slug: "it-basics",
          title: "ITのきほん",
          prerequisites: [],
          category: "基礎",
        },
        {
          id: "id-html",
          slug: "html-css-basics",
          title: "HTML/CSS 入門",
          prerequisites: ["it-basics"],
          category: "フロントエンド",
        },
        {
          id: "id-js",
          slug: "javascript-basics",
          title: "JavaScript 入門",
          prerequisites: ["it-basics"],
          category: "フロントエンド",
        },
        {
          // 扇ごとの前提 (カタログ) は FE = javascript-basics / BE = node-basics。
          // BE 側の親がこの盤面に無いので、線はフロントエンド扇の 1 本だけになる。
          id: "id-git",
          slug: "git-basics",
          title: "Git 入門",
          prerequisites: ["javascript-basics"],
          category: "基礎",
        },
      ],
      // クリア無し = it が unlocked 起点。html / js = full (1 歩)、git = edge (2 歩)。
      clearedStageIds: new Set<string>(),
      activeStageId: undefined,
    });
    const stages = await fetchStages();
    expect(stages.get("id-js")?.visibility).toBe("full");
    expect(stages.get("id-js")?.appearances).toBeUndefined();
    const git = stages.get("id-git");
    // 線だけの段でも扇の複製先は要る (無いとどの扇に幽霊ノードを置くかが決まらない)。
    expect(git?.visibility).toBe("edge");
    // ただし **線を張れる扇だけ**。バックエンド側の親 (node-basics) はこの盤面に無いので
    // その扇は挙げない — 挙げると親の無い複製が生えて、空白の楔が残る。
    expect(git?.appearances).toEqual(["フロントエンド"]);
    expect(git?.appearance_parent_ids).toEqual({ フロントエンド: "id-js" });
    // 名前も slug も出さない。appearances はカタログの置き場なので残す。
    expect(git?.title).toBeUndefined();
    expect(git?.slug).toBeUndefined();
    expect(stages.get("id-it")?.appearances).toBeUndefined();
  });

  it("幽霊ノードの線は描かれる星にしか繋がない (幽霊どうしの扇は落とす)", async () => {
    // 現行カタログの形。it → js (FE) / it → sql → node (BE)。
    // Git は FE 扇では js (full) の次、BE 扇では node (幽霊) の次。
    const s = (slug: string, prerequisites: string[], category: string) => ({
      id: `id-${slug.replace(/-basics$/, "")}`,
      slug,
      title: `${slug}`,
      prerequisites,
      category,
    });
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      stages: [
        s("it-basics", [], "基礎"),
        s("html-css-basics", ["it-basics"], "フロントエンド"),
        s("javascript-basics", ["it-basics"], "フロントエンド"),
        s("sql-basics", ["it-basics"], "バックエンド"),
        s("cli-basics", ["sql-basics"], "バックエンド"),
        s("node-basics", ["sql-basics"], "バックエンド"),
        s("git-basics", ["javascript-basics", "node-basics"], "基礎"),
      ],
      clearedStageIds: new Set<string>(),
      activeStageId: undefined,
    });
    const stages = await fetchStages();
    expect(stages.get("id-javascript")?.visibility).toBe("full"); // 1 歩
    expect(stages.get("id-node")?.visibility).toBe("edge"); // 2 歩 = 幽霊
    const git = stages.get("id-git");
    expect(git?.visibility).toBe("edge"); // js 経由で 2 歩
    // BE 扇の親 (node) も幽霊なので、その扇には線を張らない = 複製もしない。
    expect(git?.appearances).toEqual(["フロントエンド"]);
    expect(git?.appearance_parent_ids).toEqual({ フロントエンド: "id-javascript" });
  });

  it("どの扇にも線を張れない複製は、複製をやめて自分のカテゴリに 1 つだけ置く", async () => {
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      stages: [
        {
          id: "id-it",
          slug: "it-basics",
          title: "ITのきほん",
          prerequisites: [],
          category: "基礎",
        },
        {
          // 扇ごとの親 (javascript-basics / node-basics) がどちらも盤面に無い。
          id: "id-git",
          slug: "git-basics",
          title: "Git 入門",
          prerequisites: ["it-basics"],
          category: "基礎",
        },
      ],
      // 解放記録で開いた星 (= 視界の起点)。扇の親が無くても応答には載る形を作る。
      clearedStageIds: new Set<string>(),
      unlockedStageIds: new Set(["id-git"]),
      activeStageId: undefined,
    });
    const stages = await fetchStages();
    const git = stages.get("id-git");
    expect(git?.visibility).toBe("full");
    expect(git?.appearances).toBeUndefined();
    expect(git?.appearance_parent_ids).toBeUndefined();
    // 複製をやめても、自分の前提 (it-basics) からの線はそのまま引ける。
    expect(git?.parent_id).toBe("id-it");
  });

  it("描かれる星の親になっている幽霊は残す (その先へ続くフェード線を消さない)", async () => {
    const s = (slug: string, prerequisites: string[]) => ({
      id: `id-${slug}`,
      slug,
      title: `${slug} のステージ`,
      prerequisites,
      category: "基礎",
    });
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      // 本線 r → s1 → s2 → s3 → p (p は 4 歩で hidden)。
      // 解放記録で d を開くと、その手前が d → c → x と数えられ、x は 2 歩 = edge に
      // なる。ところが x の **線** は p 側 (3 歩) へ向いているので、x から引ける線が無い。
      stages: [
        s("r", []),
        s("s1", ["r"]),
        s("s2", ["s1"]),
        s("s3", ["s2"]),
        s("p", ["s3"]),
        s("x", ["p"]),
        s("c", ["x"]),
        s("d", ["c"]),
        s("e", ["d"]),
      ],
      clearedStageIds: new Set<string>(),
      unlockedStageIds: new Set(["id-d"]),
      activeStageId: undefined,
    });
    const stages = await fetchStages();
    expect(stages.get("id-d")?.visibility).toBe("full"); // 起点
    expect(stages.get("id-c")?.visibility).toBe("full"); // 1 歩
    // x は 2 歩 = 幽霊。自分の親 p は 3 歩で届かないが、描かれる c が x を親に
    // 指しているので、c → x のフェード線のために残す。
    expect(stages.get("id-x")?.visibility).toBe("edge");
    expect(stages.get("id-c")?.parent_id).toBe("id-x");
    // 幽霊が自分の親として指せるのは描かれる星だけ (幽霊どうしの線は引かない)。
    expect(stages.get("id-x")?.parent_id).toBeUndefined();
    // 3 歩以上先は配信しない。
    expect(stages.get("id-p")).toBeUndefined();
  });

  it("前提が未完了の受講登録を解放し、受講登録の集約フラグも返す", async () => {
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      ...lineSource(),
      // 受講登録がなければ 2 歩先 (edge) のステージ。
      enrolledStageIds: new Set(["id-d"]),
    });
    const res = await get("/api/skill-map/mine");
    const body = (await res.json()) as {
      skill_map: { stages: StagePayload[]; has_enrollment: boolean };
    };
    expect(body.skill_map.has_enrollment).toBe(true);
    expect(body.skill_map.stages.find((stage) => stage.id === "id-d")).toMatchObject({
      state: "unlocked",
      visibility: "full",
      enrolled: true,
    });
  });

  it("扇ごとの親 id は線だけの星にも載せる (複製先で線を張る)", async () => {
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      stages: [
        {
          id: "id-it",
          slug: "it-basics",
          title: "ITのきほん",
          prerequisites: [],
          category: "基礎",
        },
        {
          id: "id-html",
          slug: "html-css-basics",
          title: "HTML/CSS 入門",
          prerequisites: ["it-basics"],
          category: "フロントエンド",
        },
        {
          id: "id-js",
          slug: "javascript-basics",
          title: "JavaScript 入門",
          prerequisites: ["it-basics"],
          category: "フロントエンド",
        },
        {
          id: "id-node",
          slug: "node-basics",
          title: "Node.js 入門",
          prerequisites: ["it-basics"],
          category: "バックエンド",
        },
        {
          id: "id-git",
          slug: "git-basics",
          title: "Git 入門",
          prerequisites: ["javascript-basics", "node-basics"],
          category: "基礎",
        },
      ],
      clearedStageIds: new Set<string>(),
      activeStageId: undefined,
    });
    const stages = await fetchStages();
    const git = stages.get("id-git");
    expect(git?.appearance_parent_ids).toEqual({
      フロントエンド: "id-js",
      バックエンド: "id-node",
    });
    expect(stages.get("id-it")?.appearance_parent_ids).toBeUndefined();
    // 複製は扇ごとの親で線を張るので、実体側の parent_id は付けない材料が無い (前提 2 つ、parent 無し)
    // — 先頭 (js) に倒れる。画面は appearance_parent_ids を優先する。
    expect(git?.parent_id).toBe("id-js");
  });

  it("次の一歩とクリア数を返す", async () => {
    const res = await get("/api/skill-map/mine");
    const body = (await res.json()) as {
      skill_map: {
        next_stage_ids: string[];
        cleared_count: number;
        active_stage_id: string | null;
      };
    };
    expect(body.skill_map.next_stage_ids).toEqual(["id-b"]);
    expect(body.skill_map.cleared_count).toBe(1);
    expect(body.skill_map.active_stage_id).toBeNull();
  });

  describe("選んでいた現在地の続き", () => {
    const origin = "devlab-ts-ch01";
    const continuation = "devlab-ts-ch02";
    const other = "html-css-basics";
    const branch = "devlab-ts-branch";
    const labStage = (id: string) => ({
      id,
      slug: id,
      title: id,
      category: "開発ラボG",
      status: "published" as const,
      audience: "granted" as const,
    });

    it.each([
      { name: "未受講の続きは案内に出す", active: other, next: continuation },
      { name: "受講済みの続きは現在地になる", enrolled: true, active: continuation, next: null },
      { name: "未クリアなら選んだ現在地を保つ", uncleared: true, active: origin, next: null },
      { name: "続きが二つなら案内に出さない", branched: true, active: other, next: null },
      { name: "島を配信しない旧画面には案内を出さない", tiers: 6, active: other, next: null },
    ])("$name", async ({ enrolled, uncleared, branched, tiers, active, next }) => {
      const fixture = sqliteD1();
      const bindings = { DB: fixture.binding } as Env;
      const db = getDb(bindings);
      try {
        await db.batch([
          db.insert(tenants).values({ id: "ses", name: "テスト" }),
          db.insert(profiles).values({ id: CALLER.id, displayName: CALLER.name, role: "student" }),
          db
            .insert(stages)
            .values([
              labStage(origin),
              { ...labStage(continuation), prerequisites: JSON.stringify([origin]) },
              ...(branched
                ? [{ ...labStage(branch), prerequisites: JSON.stringify([origin]) }]
                : []),
              { id: other, slug: other, title: "HTML/CSS 入門", status: "published" },
            ]),
          db.insert(stageGrants).values(
            [origin, continuation, ...(branched ? [branch] : [])].map((stageId) => ({
              stageId,
              profileId: CALLER.id,
            })),
          ),
          db
            .insert(enrollments)
            .values([
              { userId: CALLER.id, stageId: origin, status: uncleared ? "active" : "completed" },
              { userId: CALLER.id, stageId: other },
              ...(enrolled ? [{ userId: CALLER.id, stageId: continuation }] : []),
            ]),
          db.insert(learnerFocus).values({ userId: CALLER.id, activeStageId: origin }),
          db.insert(sections).values({ id: "unit-html", stageId: other, title: "単元" }),
          db
            .insert(lessons)
            .values({ id: "lesson-html", sectionId: "unit-html", title: "レッスン", type: "text" }),
          db.insert(lessonProgress).values({ userId: CALLER.id, lessonId: "lesson-html" }),
        ]);
        const actual = await vi.importActual<typeof import("../lib/skill-map-data.js")>(
          "../lib/skill-map-data.js",
        );
        vi.mocked(getCaller).mockResolvedValueOnce({ caller: CALLER, db });
        vi.mocked(loadSkillMapSource).mockImplementationOnce(actual.loadSkillMapSource);
        const prepare = vi.spyOn(fixture.binding, "prepare");

        const res = await request(app, bindings, `/api/skill-map/mine?tiers=${tiers ?? 7}`, {
          token: "test",
        });
        expect(res.status).toBe(200);
        expect(await json(res)).toMatchObject({
          skill_map: {
            active_stage_id: active,
            active_stage_source: uncleared ? "chosen" : "derived",
            continuation_stage_id: next,
          },
        });
        const queries = prepare.mock.calls.map(([sql]) => sql);
        expect(queries.some((sql) => /^\s*(insert|update|delete)\b/i.test(sql))).toBe(false);
        expect(queries.some((sql) => sql.includes('from "lesson_progress"'))).toBe(
          !enrolled && !uncleared,
        );
      } finally {
        fixture.sqlite.close();
      }
    });

    it("配信された候補でも最終状態が locked なら案内に出さない", async () => {
      vi.mocked(loadSkillMapSource).mockResolvedValueOnce({
        ...lineSource(),
        continuationStageId: "id-c",
      });
      const res = await get("/api/skill-map/mine");
      expect(res.status).toBe(200);
      expect(await json(res)).toMatchObject({
        skill_map: {
          stages: expect.arrayContaining([
            expect.objectContaining({ id: "id-c", state: "locked", visibility: "full" }),
          ]),
          continuation_stage_id: null,
        },
      });
    });

    it("開発者表示で配信された章でも最終視界が hidden なら案内に出さない", async () => {
      const source = lineSource();
      vi.mocked(wantsDevReveal).mockReturnValueOnce(true);
      vi.mocked(loadSkillMapSource).mockResolvedValueOnce({
        ...source,
        stages: source.stages.map((stage) => ({ ...stage, category: "開発ラボG" })),
        unlockedStageIds: new Set(["id-c"]),
        continuationStageId: "id-c",
      });
      const res = await get("/api/skill-map/mine");
      expect(res.status).toBe(200);
      expect(await json(res)).toMatchObject({
        skill_map: {
          stages: expect.arrayContaining([
            expect.objectContaining({ id: "id-c", state: "unlocked", visibility: "hidden" }),
          ]),
          continuation_stage_id: null,
        },
      });
    });
  });

  it("受講登録の有無を霧の外の星にだけ載せる (霧には個人の割当を漏らさない)", async () => {
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      ...lineSource(),
      enrolledStageIds: new Set(["id-b"]),
    });
    const stages = await fetchStages();
    expect(stages.get("id-b")?.enrolled).toBe(true);
    expect(stages.get("id-c")?.enrolled).toBe(false);
    // 霧の星は「割り当てられているか」も漏らさない (項目そのものを付けない)。
    expect(Object.keys(stages.get("id-d") ?? {})).not.toContain("enrolled");
  });

  it("線を引く親の id を全部の星に載せる (ツリーが線とリング = 深さを決めるのに使う)", async () => {
    const stages = await fetchStages();
    expect(stages.get("id-c")?.parent_id).toBe("id-b");
    expect(stages.get("id-a")?.parent_id).toBeUndefined();
    // 霧の星にも線は引く — 無いと先のスキルが内側のリングに置かれてしまう。
    expect(stages.get("id-d")?.parent_id).toBe("id-c");
    // 前提 id の配列は返さない (使い手が無い。解放条件は lock_reasons が名前で出す)。
    expect(Object.keys(stages.get("id-c") ?? {})).not.toContain("prerequisite_ids");
  });

  it("前提が 2 つでも線は parent の 1 本。線の無い前提は解放条件に残る", async () => {
    const base = lineSource();
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      ...base,
      stages: [
        ...base.stages,
        {
          id: "id-x",
          slug: "x",
          title: "x のステージ",
          // 線は b の 1 本だけ。c は「線の無い前提」(AND の 2 本目)。
          prerequisites: ["c", "b"],
          parent: "b",
          category: "プログラミング",
        },
      ],
    });
    const stages = await fetchStages();
    const x = stages.get("id-x");
    expect(x?.parent_id).toBe("id-b");
    expect(x?.state).toBe("locked");
    // b (起点) の隣 = 1 歩なので解放条件が出る。線の無い locked の c はテーマ名で残る。
    expect(x?.visibility).toBe("full");
    expect(x?.lock_reasons).toEqual(["テーマ", "b のステージ"]);
  });

  it("full のロックの前提も伏せ、開発者表示では実名を返す", async () => {
    const source = lineSource();
    source.stages.push({
      ...source.stages.find((stage) => stage.slug === "c"),
      title: "x のステージ",
      canDo: "x ができる",
      category: "プログラミング",
      iconPath: "tenant/ses/courses/x/icon.svg",
      id: "id-x",
      slug: "x",
      prerequisites: ["b", "c"],
      theme: "テーマ",
    });
    const c = source.stages.find((stage) => stage.slug === "c");
    if (c) c.theme = "テーマC";
    vi.mocked(loadSkillMapSource).mockResolvedValue(source);
    const stages = await fetchStages();
    expect(stages.get("id-c")?.visibility).toBe("full");
    expect(stages.get("id-c")?.has_icon).toBeUndefined();
    expect(stages.get("id-x")?.lock_reasons).toEqual(["b のステージ", "テーマC"]);
    vi.mocked(wantsDevReveal).mockReturnValue(true);
    const revealed = await fetchStages();
    expect(revealed.get("id-x")?.lock_reasons).toEqual(["b のステージ", "c のステージ"]);
    expect(revealed.get("id-c")?.has_icon).toBe(true);
  });

  it("解放記録で開いた星は unlocked になり、視界の起点にもなる", async () => {
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      ...lineSource(),
      unlockedStageIds: new Set(["id-d"]),
    });
    const stages = await fetchStages();
    expect(stages.get("id-d")?.state).toBe("unlocked");
    // d が起点になるので、その隣 (e) が線だけの段から出て full になる。
    expect(stages.get("id-e")?.visibility).toBe("full");
    // その先 (f) も 2 歩 = 線だけ浮かび上がる。
    expect(stages.get("id-f")?.visibility).toBe("edge");
  });

  it("フォーカスの出どころと集中ボーナスを返す", async () => {
    // 「今日」の定義はアプリ基準 TZ の 1 か所 (`toStudyDate`) に任せる。
    // ここで +9h を自前計算すると、実装が TZ の扱いを変えたときに気付けない。
    const today = toStudyDate(new Date());
    const yesterday = addStudyDays(today, -1);
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      ...lineSource(),
      activeStageId: "id-c",
      activeStageSource: "chosen",
    });
    vi.mocked(loadFocusCompletions).mockResolvedValue([
      { stageId: "id-c", date: today },
      { stageId: "id-c", date: yesterday },
    ]);
    const res = await get("/api/skill-map/mine");
    const body = (await res.json()) as {
      skill_map: {
        active_stage_source: string;
        focus_bonus: { streak_days: number; multiplier: number };
      };
    };
    expect(body.skill_map.active_stage_source).toBe("chosen");
    expect(body.skill_map.focus_bonus.streak_days).toBe(2);
    expect(body.skill_map.focus_bonus.multiplier).toBe(1.25);
  });

  it("進行中の星は active として返り、到達説明も付く", async () => {
    vi.mocked(loadSkillMapSource).mockResolvedValue({ ...lineSource(), activeStageId: "id-c" });
    const stages = await fetchStages();
    expect(stages.get("id-c")?.state).toBe("active");
    expect(stages.get("id-c")?.can_do).toBe("c ができる");
  });

  it("ステージが 1 つも無くても 200 で空のマップを返す", async () => {
    vi.mocked(loadSkillMapSource).mockResolvedValue({
      stages: [],
      clearedStageIds: new Set(),
      activeStageId: undefined,
    });
    const res = await get("/api/skill-map/mine");
    expect(res.status).toBe(200);
    const body = (await res.json()) as { skill_map: { stages: unknown[] } };
    expect(body.skill_map.stages).toEqual([]);
  });

  it("読み出しが落ちたらエラー応答にする (握り潰さない)", async () => {
    vi.mocked(loadSkillMapSource).mockRejectedValue(
      new ApiError("プロフィールが見つかりません", 403),
    );
    const res = await get("/api/skill-map/mine");
    expect(res.status).toBe(403);
  });
});

describe("GET /api/skill-profile/mine", () => {
  it("認証が無ければ 401", async () => {
    const res = await get("/api/skill-profile/mine", false);
    expect(res.status).toBe(401);
  });

  it("XP の内訳とレベルを返す", async () => {
    const res = await get("/api/skill-profile/mine");
    expect(res.status).toBe(200);
    const body = (await res.json()) as {
      skill_profile: {
        xp: Record<string, number>;
        level: Record<string, number>;
        streak: { current: number; longest: number; today: string };
      };
    };
    // 4 レッスン + 2 クイズ + 1 ステージ = 40 + 60 + 200
    expect(body.skill_profile.xp.total).toBe(300);
    expect(body.skill_profile.xp.from_lessons).toBe(40);
    expect(body.skill_profile.xp.from_quizzes).toBe(60);
    expect(body.skill_profile.xp.from_stages).toBe(200);
    expect(body.skill_profile.level.level).toBe(3);
    expect(body.skill_profile.streak.current).toBe(0);
  });

  it("本の章・記事のクイズの合格と読了した本を XP に足す", async () => {
    vi.mocked(loadSkillProfileCounts).mockResolvedValue({
      completedLessons: 0,
      passedQuizzes: 0,
      clearedStages: 0,
      passedReadingQuizzes: 5,
      completedBooks: 1,
    });
    const body = (await (await get("/api/skill-profile/mine")).json()) as {
      skill_profile: { xp: Record<string, number> };
    };
    expect(body.skill_profile.xp).toMatchObject({
      total: 250,
      passed_reading_quizzes: 5,
      completed_books: 1,
      from_reading_quizzes: 150,
      from_books: 100,
    });
  });

  it("学習ログがあればストリークを返す", async () => {
    const today = toStudyDate(new Date());
    const yesterday = addStudyDays(today, -1);
    vi.mocked(loadStudyDays).mockResolvedValue([
      { date: today, watched_sec: 120, completed_lessons: 1 },
      { date: yesterday, watched_sec: 60, completed_lessons: 0 },
    ]);
    const res = await get("/api/skill-profile/mine");
    const body = (await res.json()) as { skill_profile: { streak: { current: number } } };
    expect(body.skill_profile.streak.current).toBe(2);
  });
});

/**
 * 2 つの連結成分をまたぐ形。root1 — x と root2 — m — p があり、x は root1 と p の
 * 両方を前提にする。x は 1 歩先 (full) なので解放条件が出るが、p は root2 から 2 歩で
 * 線だけの段。このとき x の解放条件に p の **タイトル** を出すと、ぼかしたはずの名前が
 * 手前の星から読めてしまう。
 *
 * 解放条件を 1 歩先までに絞っても、**線の無い前提 (AND の 2 本目) は視界の外にあり得る**
 * ので、この伏せ字は残る。
 */
function twoComponentSource() {
  const s = (slug: string, prerequisites: string[], theme?: string) => ({
    id: `id-${slug}`,
    slug,
    title: `${slug} のステージ`,
    prerequisites,
    canDo: `${slug} ができる`,
    category: "プログラミング",
    ...(theme ? { theme } : {}),
  });
  return {
    stages: [
      s("root1", [], "テーマX"),
      // 線は root1 の 1 本 (前提の先頭)。p は線の無い前提。
      s("x", ["root1", "p"], "テーマX"),
      s("root2", [], "テーマY"),
      s("m", ["root2"], "テーマY"),
      // p はテーマを持たない (CMS で作った直後のステージと同じ形)。
      s("p", ["m"]),
    ],
    clearedStageIds: new Set<string>(),
    activeStageId: undefined,
  };
}

describe("GET /api/skill-map/mine — 霧の星は解放条件にも名前を出さない", () => {
  beforeEach(() => {
    vi.mocked(loadSkillMapSource).mockResolvedValue(twoComponentSource());
  });

  it("霧の前提はタイトルではなくテーマ名 / 伏せ字で並ぶ", async () => {
    const stages = await fetchStages();
    expect(stages.get("id-x")?.visibility).toBe("full");
    expect(stages.get("id-p")?.visibility).toBe("edge");
    const reasons = stages.get("id-x")?.lock_reasons ?? [];
    // 見えている前提 (root1) はタイトルのまま。霧の中の p は伏せる。
    expect(reasons).toContain("root1 のステージ");
    expect(reasons).not.toContain("p のステージ");
    // p はテーマも持たないので伏せ字に落ちる。
    expect(reasons).toContain("？？？");
  });

  it("テーマがあれば霧の前提はテーマ名で出る", async () => {
    const source = twoComponentSource();
    const p = source.stages.find((s) => s.slug === "p");
    if (p) Object.assign(p, { theme: "テーマY" });
    vi.mocked(loadSkillMapSource).mockResolvedValue(source);
    const stages = await fetchStages();
    expect(stages.get("id-x")?.lock_reasons).toEqual(["root1 のステージ", "テーマY"]);
  });

  it("2 歩先の星はテーマも名前も返さない", async () => {
    const stages = await fetchStages();
    const p = stages.get("id-p");
    expect(p?.theme).toBeUndefined();
    // 線だけの段なので名前も到達説明も返さない。
    expect(p?.title).toBeUndefined();
    expect(p?.can_do).toBeUndefined();
  });

  it("未知 slug の前提は生の slug ではなく伏せ字で返す", async () => {
    const source = twoComponentSource();
    source.stages.push({
      id: "id-orphan",
      slug: "orphan",
      title: "孤児 のステージ",
      // root1 を前提に持たせて視界に入れる (孤立させると霧に沈み、解放条件ごと返らない)。
      prerequisites: ["root1", "does-not-exist"],
      canDo: "orphan ができる",
      category: "プログラミング",
      theme: "テーマX",
    });
    vi.mocked(loadSkillMapSource).mockResolvedValue(source);
    const stages = await fetchStages();
    const reasons = stages.get("id-orphan")?.lock_reasons ?? [];
    expect(reasons).toEqual(["root1 のステージ", "非公開の教材"]);
    expect(reasons.join()).not.toContain("does-not-exist");
  });
});

describe("GET /api/skill-map/mine — 開発者モード (FAB オン)", () => {
  it("霧より先の星にも slug と解放条件を載せる (画面がぼかさず名前を出す材料)", async () => {
    vi.mocked(wantsDevReveal).mockReturnValue(true);
    const stages = await fetchStages();
    const e = stages.get("id-e");
    expect(e?.visibility).toBe("hidden");
    expect(e?.title).toBe("e のステージ");
    expect(e?.slug).toBe("e");
    expect(e?.lock_reasons).toEqual(["d のステージ"]);
    expect(e?.has_icon).toBeUndefined();
  });

  it("4 歩以上先も落とさない (開発者は全体の配置を見たい)", async () => {
    vi.mocked(wantsDevReveal).mockReturnValue(true);
    const stages = await fetchStages();
    expect(stages.size).toBe(6);
    const f = stages.get("id-f");
    expect(f?.visibility).toBe("hidden");
    expect(f?.title).toBe("f のステージ");
    expect(f?.parent_id).toBe("id-e");
  });

  it("応答に dev_mode を立て、本番では available も false のまま", async () => {
    vi.mocked(wantsDevReveal).mockReturnValue(true);
    const res = await get("/api/skill-map/mine");
    const body = (await res.json()) as {
      skill_map: { dev_mode?: boolean; dev_mode_available?: boolean };
    };
    expect(body.skill_map.dev_mode).toBe(true);
    // isDevMode はモック既定 false = 本番相当。available は env の有無で、今回の
    // リクエストが開発者表示かどうか (dev_mode) とは別フラグ。
    expect(body.skill_map.dev_mode_available).toBe(false);
  });

  it("開発者表示オフでは霧の星に slug も解放条件も載せない", async () => {
    const stages = await fetchStages();
    const e = stages.get("id-e");
    expect(e?.slug).toBeUndefined();
    expect(e?.lock_reasons).toBeUndefined();
  });
});

/** R2 の get だけ覚える素朴なバケット (アイコンプロキシのテスト用)。 */
function fakeMaterialsBucket(objects: Record<string, string>, onGet?: (key: string) => void) {
  return {
    get: async (key: string) => {
      onGet?.(key);
      const body = objects[key];
      if (body === undefined) return null;
      return { body, size: body.length, httpMetadata: { contentType: "image/svg+xml" } };
    },
  };
}

describe("GET /api/skill-map/stages/:id/icon", () => {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"/>';
  const iconPath = (slug: string) => `tenant/ses/courses/${slug}/icon-abcd1234.svg`;

  beforeEach(() => {
    env.MATERIALS_BUCKET = fakeMaterialsBucket({
      [iconPath("a")]: svg,
      [iconPath("b")]: svg,
      [iconPath("e")]: svg,
    }) as unknown as Env["MATERIALS_BUCKET"];
  });

  it("認証が無ければ 401", async () => {
    const res = await get("/api/skill-map/stages/id-a/icon", false);
    expect(res.status).toBe(401);
  });

  it("霧の外の星の SVG を返す (R2 キーは応答に出さない)", async () => {
    const res = await get("/api/skill-map/stages/id-a/icon");
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toMatch(/image\/svg\+xml/);
    expect(res.headers.get("Cache-Control")).toBe("private, no-store");
    expect(await res.text()).toBe(svg);
  });

  it("full でもロックの星は 404、開発者表示なら返す", async () => {
    env.MATERIALS_BUCKET = fakeMaterialsBucket({
      [iconPath("c")]: svg,
    }) as unknown as Env["MATERIALS_BUCKET"];
    expect((await get("/api/skill-map/stages/id-c/icon")).status).toBe(404);
    vi.mocked(wantsDevReveal).mockReturnValue(true);
    const res = await get("/api/skill-map/stages/id-c/icon");
    expect(res.status).toBe(200);
    expect(await res.text()).toBe(svg);
  });

  it("霧の星は存在ごと 404 (アイコンの有無で霧の中を探れない)", async () => {
    const res = await get("/api/skill-map/stages/id-d/icon");
    expect(res.status).toBe(404);
    const body = (await res.json()) as { error: string };
    expect(body.error).toBe("ステージが見つかりません");
  });

  it("幽霊ノード (3 歩先) も同じ 404 文言", async () => {
    const res = await get("/api/skill-map/stages/id-e/icon");
    expect(res.status).toBe(404);
    const body = (await res.json()) as { error: string };
    expect(body.error).toBe("ステージが見つかりません");
  });

  it("開発者表示でも霧の星のアイコンは出さない (開始できない星の正体を形で漏らさない)", async () => {
    vi.mocked(wantsDevReveal).mockReturnValue(true);
    const res = await get("/api/skill-map/stages/id-d/icon");
    expect(res.status).toBe(404);
  });

  it("存在しない id も同じ 404 文言 (有無を区別しない)", async () => {
    const res = await get("/api/skill-map/stages/id-no-such/icon");
    expect(res.status).toBe(404);
    const body = (await res.json()) as { error: string };
    expect(body.error).toBe("ステージが見つかりません");
  });

  it("R2 に実体が無い星も 404", async () => {
    env.MATERIALS_BUCKET = fakeMaterialsBucket({}) as unknown as Env["MATERIALS_BUCKET"];
    const res = await get("/api/skill-map/stages/id-a/icon");
    expect(res.status).toBe(404);
  });
});

describe("GET /api/skill-map/icons", () => {
  const svgOf = (slug: string) => `<svg xmlns="http://www.w3.org/2000/svg" id="${slug}"/>`;
  const iconPath = (slug: string) => `tenant/ses/courses/${slug}/icon-abcd1234.svg`;

  beforeEach(() => {
    vi.mocked(loadSkillMapSource).mockClear();
    env.MATERIALS_BUCKET = fakeMaterialsBucket({
      [iconPath("a")]: svgOf("a"),
      [iconPath("b")]: svgOf("b"),
      [iconPath("c")]: svgOf("c"),
      [iconPath("d")]: svgOf("d"),
      [iconPath("e")]: svgOf("e"),
    }) as unknown as Env["MATERIALS_BUCKET"];
  });

  it("認証が無ければ 401", async () => {
    const res = await get("/api/skill-map/icons", false);
    expect(res.status).toBe(401);
  });

  it("霧の外の SVG を 1 応答にまとめる (マップ評価は 1 回、R2 キーは出さない)", async () => {
    const res = await get("/api/skill-map/icons");
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toBe("private, no-store");
    expect(loadSkillMapSource).toHaveBeenCalledTimes(1);
    const body = (await res.json()) as { icons: Record<string, string> };
    expect(body.icons["id-a"]).toBe(svgOf("a"));
    expect(body.icons["id-b"]).toBe(svgOf("b"));
    expect(body.icons["id-c"]).toBeUndefined();
    expect(body.icons["id-d"]).toBeUndefined();
    expect(body.icons["id-e"]).toBeUndefined();
    expect(JSON.stringify(body)).not.toContain("tenant/ses/courses");
  });

  it("霧の星の R2 は取りに行かない (有無で霧の中を探れない)", async () => {
    const keys: string[] = [];
    env.MATERIALS_BUCKET = fakeMaterialsBucket(
      {
        [iconPath("a")]: svgOf("a"),
        [iconPath("d")]: svgOf("d"),
        [iconPath("e")]: svgOf("e"),
      },
      (key) => keys.push(key),
    ) as unknown as Env["MATERIALS_BUCKET"];
    const res = await get("/api/skill-map/icons");
    expect(res.status).toBe(200);
    expect(keys.some((key) => key.includes("/d/"))).toBe(false);
    expect(keys.some((key) => key.includes("/e/"))).toBe(false);
  });

  it("開発者表示でも霧の星のアイコンは出さない", async () => {
    vi.mocked(wantsDevReveal).mockReturnValue(true);
    const res = await get("/api/skill-map/icons");
    const body = (await res.json()) as { icons: Record<string, string> };
    expect(body.icons["id-d"]).toBeUndefined();
    expect(body.icons["id-e"]).toBeUndefined();
  });

  it("ロックの星は R2 からも読まず、開発者表示では返す", async () => {
    const keys: string[] = [];
    env.MATERIALS_BUCKET = fakeMaterialsBucket({ [iconPath("c")]: svgOf("c") }, (key) =>
      keys.push(key),
    ) as unknown as Env["MATERIALS_BUCKET"];
    const res = await get("/api/skill-map/icons");
    expect(((await res.json()) as { icons: Record<string, string> }).icons["id-c"]).toBeUndefined();
    expect(keys).not.toContain(iconPath("c"));
    vi.mocked(wantsDevReveal).mockReturnValue(true);
    const dev = await get("/api/skill-map/icons");
    expect(((await dev.json()) as { icons: Record<string, string> }).icons["id-c"]).toBe(
      svgOf("c"),
    );
  });

  it("R2 に実体が無い星はキーごと落とす (200 のまま)", async () => {
    env.MATERIALS_BUCKET = fakeMaterialsBucket({
      [iconPath("b")]: svgOf("b"),
    }) as unknown as Env["MATERIALS_BUCKET"];
    const res = await get("/api/skill-map/icons");
    expect(res.status).toBe(200);
    const body = (await res.json()) as { icons: Record<string, string> };
    expect(body.icons["id-a"]).toBeUndefined();
    expect(body.icons["id-b"]).toBe(svgOf("b"));
  });
});

// 退役した Git のステージを使う固定入力で、複製の汎用機能を引き続き検証する。
vi.mock("@stella/shared/skill-map/appearances", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@stella/shared/skill-map/appearances")>();
  return {
    ...actual,
    appearancesOf: (slug: string) =>
      slug === "git-basics" || slug === "staff-mirror"
        ? ["フロントエンド", "バックエンド"]
        : undefined,
    appearancePrerequisitesOf: (slug: string) => {
      if (slug === "git-basics") {
        return { フロントエンド: ["javascript-basics"], バックエンド: ["node-basics"] };
      }
      // 管理盤面のテスト用。フロントの親は載る星、バックの親は応答に載らない。
      if (slug === "staff-mirror") {
        return { フロントエンド: ["live-course"], バックエンド: ["missing-parent"] };
      }
      return undefined;
    },
  };
});

const staffIconPath = (slug: string) => `tenant/ses/courses/${slug}/icon.svg`;

function staffRow(
  over: Partial<StaffSkillMapStageRow> & Pick<StaffSkillMapStageRow, "slug">,
): StaffSkillMapStageRow {
  return {
    id: `id-${over.slug}`,
    tenantId: "ses",
    title: `${over.slug} のステージ`,
    category: "フロントエンド",
    prerequisites: null,
    parent: null,
    canDo: `${over.slug} ができる`,
    theme: "テーマ",
    iconPath: null,
    audience: "catalog",
    status: "published",
    grantedCount: 0,
    enrolledCount: 0,
    ...over,
    slug: over.slug,
  };
}

/** 管理盤面の固定入力。退役・Extra・島・載らない親を混ぜる。 */
function staffBoardRows(): StaffSkillMapStageRow[] {
  return [
    staffRow({ slug: "draft-course", status: "draft", enrolledCount: 1 }),
    staffRow({
      slug: "live-course",
      status: "published",
      enrolledCount: 4,
      grantedCount: 9,
      iconPath: staffIconPath("live-course"),
    }),
    staffRow({
      slug: "old-course",
      status: "archived",
      parent: "live-course",
      prerequisites: JSON.stringify(["live-course"]),
    }),
    staffRow({
      slug: "git-basics",
      status: "published",
      iconPath: staffIconPath("git-basics"),
    }),
    staffRow({
      slug: "extra-course",
      audience: "granted",
      status: "published",
      grantedCount: 0,
      enrolledCount: 2,
      parent: "dev-env-basics",
      prerequisites: JSON.stringify(["dev-env-basics"]),
    }),
    staffRow({
      slug: "extra-used",
      audience: "granted",
      status: "draft",
      grantedCount: 3,
      enrolledCount: 1,
    }),
    staffRow({
      slug: "devops-island",
      category: "DevOps",
      status: "published",
      parent: "python-basics",
      prerequisites: JSON.stringify(["python-basics"]),
      iconPath: staffIconPath("devops-island"),
    }),
    staffRow({
      slug: "staff-mirror",
      status: "published",
      parent: "live-course",
      prerequisites: JSON.stringify(["live-course"]),
    }),
    staffRow({
      slug: "orphan-child",
      status: "published",
      parent: "git-basics",
      prerequisites: JSON.stringify(["git-basics"]),
    }),
  ];
}

const staffGet = (path: string, auth = true) =>
  app.request(path, auth ? { headers: { Authorization: "Bearer test" } } : {}, env);

async function fetchStaffStages(): Promise<Map<string, StaffSkillMapStagePayload>> {
  const res = await staffGet("/api/skill-map/staff");
  expect(res.status).toBe(200);
  const body = (await res.json()) as { stages: StaffSkillMapStagePayload[] };
  return new Map(body.stages.map((stage) => [stage.slug, stage]));
}

describe("GET /api/skill-map/staff", () => {
  beforeEach(() => {
    CALLER.role = "admin";
    vi.mocked(loadStaffSkillMapRows).mockResolvedValue(staffBoardRows());
  });

  it("認証が無ければ 401", async () => {
    const res = await staffGet("/api/skill-map/staff", false);
    expect(res.status).toBe(401);
  });

  it("受講者は 403、管理者は 200", async () => {
    CALLER.role = "student";
    const student = await staffGet("/api/skill-map/staff");
    expect(student.status).toBe(403);
    const denied = (await student.json()) as { error: string };
    expect(denied.error).toBe("権限がありません");

    CALLER.role = "admin";
    const res = await staffGet("/api/skill-map/staff");
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toBe("private, no-store");
  });

  it("draft・published・archived が status 付きで載り、退役ステージは載らない", async () => {
    const stages = await fetchStaffStages();
    expect(stages.get("draft-course")?.status).toBe("draft");
    expect(stages.get("live-course")?.status).toBe("published");
    expect(stages.get("old-course")?.status).toBe("archived");
    expect(stages.get("git-basics")).toBeUndefined();
    for (const stage of stages.values()) {
      expect(stage.state).toBe("unlocked");
      expect(stage.visibility).toBe("full");
      expect(stage).not.toHaveProperty("enrolled");
      expect(stage).not.toHaveProperty("lock_reasons");
    }
    expect(stages.get("live-course")?.has_icon).toBe(true);
    expect(stages.get("draft-course")?.has_icon).toBeUndefined();
  });

  it("盤面に載る各ステージに教材の集計を付ける", async () => {
    vi.mocked(loadStageContentSummaries).mockResolvedValue(
      new Map(staffBoardRows().map(({ id }) => [id, CONTENT_SUMMARY])),
    );

    const stages = await fetchStaffStages();

    expect(stages.size).toBeGreaterThan(0);
    for (const stage of stages.values()) expect(stage.content).toEqual(CONTENT_PAYLOAD);
    expect(loadStageContentSummaries).toHaveBeenCalledExactlyOnceWith(expect.anything());
  });

  it("教材の集計に失敗しても content を省いて 200 を返す", async () => {
    const error = new Error("summary failed");
    vi.mocked(loadStageContentSummaries).mockRejectedValueOnce(error);
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    try {
      const stages = await fetchStaffStages();

      expect(stages.get("live-course")?.status).toBe("published");
      for (const stage of stages.values()) expect(stage).not.toHaveProperty("content");
      expect(log).toHaveBeenCalledWith("[skill-map] 教材の集計に失敗しました", error);
    } finally {
      log.mockRestore();
    }
  });

  it("Extra は割り当てが無くても載り、audience と granted_count が付く", async () => {
    const stages = await fetchStaffStages();
    const empty = stages.get("extra-course");
    expect(empty?.audience).toBe("granted");
    expect(empty?.granted_count).toBe(0);
    expect(empty?.enrolled_count).toBe(2);
    const used = stages.get("extra-used");
    expect(used?.audience).toBe("granted");
    expect(used?.granted_count).toBe(3);
    expect(used?.enrolled_count).toBe(1);
    const catalog = stages.get("live-course");
    expect(catalog?.audience).toBeUndefined();
    expect(catalog?.granted_count).toBe(0);
    expect(catalog?.enrolled_count).toBe(4);
  });

  it("島のステージは表示条件を満たしていなくても載る", async () => {
    const stages = await fetchStaffStages();
    const devops = stages.get("devops-island");
    expect(devops?.category).toBe("DevOps");
    expect(devops?.status).toBe("published");
    expect(devops?.parent_id).toBeUndefined();
  });

  it("載らない親を指す parent_id は出さない", async () => {
    const stages = await fetchStaffStages();
    expect(stages.get("old-course")?.parent_id).toBe("id-live-course");
    expect(stages.get("orphan-child")?.parent_id).toBeUndefined();
    expect(stages.get("extra-course")?.parent_id).toBeUndefined();
    const mirror = stages.get("staff-mirror");
    expect(mirror?.parent_id).toBe("id-live-course");
    expect(mirror?.appearances).toEqual(["フロントエンド"]);
    expect(mirror?.appearance_parent_ids).toEqual({ フロントエンド: "id-live-course" });
  });
});

describe("GET /api/skill-map/staff/icons", () => {
  const svgOf = (slug: string) => `<svg xmlns="http://www.w3.org/2000/svg" id="${slug}"/>`;

  beforeEach(() => {
    CALLER.role = "admin";
    vi.mocked(loadStaffSkillMapRows).mockResolvedValue(staffBoardRows());
  });

  it("受講者は 403", async () => {
    CALLER.role = "student";
    const res = await staffGet("/api/skill-map/staff/icons");
    expect(res.status).toBe(403);
  });

  it("盤面に載るステージのアイコンだけ返す", async () => {
    const fetched: string[] = [];
    env.MATERIALS_BUCKET = fakeMaterialsBucket(
      {
        [staffIconPath("live-course")]: svgOf("live-course"),
        [staffIconPath("devops-island")]: svgOf("devops-island"),
        [staffIconPath("git-basics")]: svgOf("git-basics"),
      },
      (key) => fetched.push(key),
    ) as unknown as Env["MATERIALS_BUCKET"];

    const res = await staffGet("/api/skill-map/staff/icons");
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toBe("private, no-store");
    const body = (await res.json()) as { icons: Record<string, string> };
    expect(body.icons["id-live-course"]).toBe(svgOf("live-course"));
    expect(body.icons["id-devops-island"]).toBe(svgOf("devops-island"));
    expect(body.icons["id-git-basics"]).toBeUndefined();
    expect(body.icons["id-draft-course"]).toBeUndefined();
    expect(Object.keys(body.icons).sort()).toEqual(["id-devops-island", "id-live-course"]);
    expect(fetched.some((key) => key.includes("git-basics"))).toBe(false);
    expect(JSON.stringify(body)).not.toContain("tenant/ses/courses");
  });
});
