/**
 * Phase 3b — ステージの自己開始 (`POST /api/stages/:id/start`) の route テスト。
 *
 * 見ているのは **API 境界の責務** だけ:
 *   - 開始してよい星かを評価器で決めている (unlocked / active だけ通す)
 *   - 断り方が状態ごとに正しい (cleared はそのまま / locked は前提名 / fog は汎用文言)
 *   - 霧の 400 が「存在しない星」「フォーカス切り替え」と **同じ文言** (存在を漏らさない)
 *   - 二重に始めても登録が増えない (冪等)
 *   - 講師も受講者と同じく自分で始められる
 *
 * D1 は `lib/skill-map-data.js` / `lib/enrollment-write.js` を差し替えて、インメモリの
 * 道と登録集合で代用する (skill-map.test.ts と同じ流儀)。
 */

import { Hono } from "hono";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { Env } from "../env.js";
import { recordAudit } from "../lib/audit.js";
import { ApiError, type ProfileRole } from "../lib/authz.js";
import { startSelfEnrollment } from "../lib/enrollment-write.js";
import {
  loadEnrolledStageIds,
  loadSkillMapSource,
  saveFocusStageId,
} from "../lib/skill-map-data.js";
import { loadStaffEnrollableStage } from "../lib/staff-stage-enroll.js";
import { skillMapRoute } from "./skill-map.js";
import { stageStartRoute } from "./stage-start.js";

vi.mock("../lib/skill-map-data.js", async (importOriginal) => ({
  // 差し替えるのは I/O を持つ口だけ。純粋なヘルパ (視界の段の申告など) は本物を使う。
  ...(await importOriginal<typeof import("../lib/skill-map-data.js")>()),
  // 開発モードはテストでは常に無効 (本番挙動を検証する)。
  isDevMode: () => false,
  wantsDevReveal: () => false,
  shouldRevealDevMap: () => false,
  loadSkillMapSource: vi.fn(),
  loadSkillProfileCounts: vi.fn(),
  loadStudyDays: vi.fn(),
  loadEnrolledStageIds: vi.fn(),
  loadFocusCompletions: vi.fn(),
  loadFocusStageId: vi.fn(),
  saveFocusStageId: vi.fn(),
}));

vi.mock("../lib/enrollment-write.js", () => ({
  startSelfEnrollment: vi.fn(),
}));

vi.mock("../lib/staff-stage-enroll.js", () => ({
  loadStaffEnrollableStage: vi.fn(),
}));

// 監査は best-effort の付随処理。ここでは呼ばれても落ちないことだけ担保する。
vi.mock("../lib/audit.js", () => ({
  clientIp: () => null,
  recordAudit: vi.fn(async () => undefined),
}));

const BASE_CALLER = {
  id: "seed-learner",
  role: "student" as ProfileRole,
  name: "受講者",
  email: null,
};

/** テストごとに差し替える呼び出し元 (ロールを変える test がある)。 */
let caller: typeof BASE_CALLER;

vi.mock("../lib/authz.js", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../lib/authz.js")>();
  return {
    ...actual,
    getCaller: vi.fn(async (c: { req: { header: (name: string) => string | undefined } }) => {
      const header = c.req.header("Authorization") ?? "";
      if (!header.startsWith("Bearer ")) {
        throw new actual.ApiError("Authorization ヘッダが必要です", 401);
      }
      return { caller, db: {} };
    }),
  };
});

const app = new Hono<{ Bindings: Env }>().route("/", stageStartRoute).route("/", skillMapRoute);
const env = {} as Env;

/**
 * 一本道 a → b → c → far → fog (id = slug)。
 *
 * 起点 (前提なし) は a なので、a = unlocked・b = locked (full)・c = 2 歩 (fog)・
 * far 以遠はさらに先。cleared は個別に足す。
 *
 * `stage-b2` は a の隣 (= 解放条件が出る 1 歩先) に置きつつ、**視界の外にある前提**
 * (`stage-deep`) も持つ。deep は未知 slug を前提に持つので他の星と辺で繋がらず、
 * 距離が測れない = 見せない側に落ちる。「見えている星の解放条件から、見えない星の
 * 名前が読めない」ことを見るための配置。
 */
function pathSource(cleared: string[] = []) {
  const stage = (slug: string, prerequisites: string[]) => ({
    id: slug,
    slug,
    title: `${slug} のステージ`,
    prerequisites,
    category: "プログラミング",
    theme: "テーマX",
  });
  return {
    stages: [
      stage("stage-a", []),
      stage("stage-b", ["stage-a"]),
      stage("stage-c", ["stage-b"]),
      // 線は先頭 (stage-a) の 1 本。deep は「線の無い前提」で視界の外にいる。
      stage("stage-b2", ["stage-a", "stage-deep"]),
      stage("stage-deep", ["stage-never-published"]),
      stage("stage-far", ["stage-c"]),
      stage("stage-fog", ["stage-far"]),
    ],
    clearedStageIds: new Set(cleared),
    enrolledStageIds: new Set(enrolledIds),
  };
}

/** 自己開始で作られた登録 (冪等の確認に使う)。 */
let enrolledIds: Set<string>;

function start(stageId: string, opts: { auth?: boolean } = {}) {
  const { auth = true } = opts;
  return app.request(
    `/api/stages/${stageId}/start`,
    { method: "POST", headers: auth ? { Authorization: "Bearer test" } : {} },
    env,
  );
}

function putFocus(body: { stageId?: string | null }, auth = true) {
  return app.request(
    "/api/skill-map/active-stage",
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(auth ? { Authorization: "Bearer test" } : {}),
      },
      body: JSON.stringify(body),
    },
    env,
  );
}

async function errorOf(res: Response): Promise<string> {
  return ((await res.json()) as { error?: string }).error ?? "";
}

beforeEach(() => {
  vi.clearAllMocks();
  caller = { ...BASE_CALLER };
  enrolledIds = new Set<string>();
  vi.mocked(loadSkillMapSource).mockImplementation(async () => pathSource());
  vi.mocked(loadEnrolledStageIds).mockImplementation(async () => new Set(enrolledIds));
  vi.mocked(startSelfEnrollment).mockImplementation(async (_db, _caller, stageId) => {
    const created = !enrolledIds.has(stageId);
    enrolledIds.add(stageId);
    return { row: { id: `enr-${stageId}` }, created, reactivated: false } as Awaited<
      ReturnType<typeof startSelfEnrollment>
    >;
  });
});

describe("POST /api/stages/:id/start", () => {
  it("認証が無ければ 401", async () => {
    expect((await start("stage-a", { auth: false })).status).toBe(401);
  });

  it("解放済み (unlocked) の星は始められる", async () => {
    const res = await start("stage-a");
    expect(res.status).toBe(200);
    const body = (await res.json()) as {
      enrollment: { id: string };
      created: boolean;
      state: string;
    };
    expect(body.state).toBe("unlocked");
    expect(body.created).toBe(true);
    expect(body.enrollment.id).toBe("enr-stage-a");
    expect(startSelfEnrollment).toHaveBeenCalledWith({}, caller, "stage-a");
  });

  it("二重に始めても登録は増えない (冪等・created:false)", async () => {
    expect((await start("stage-a")).status).toBe(200);
    const again = await start("stage-a");
    expect(again.status).toBe(200);
    expect(((await again.json()) as { created: boolean }).created).toBe(false);
    expect(enrolledIds.size).toBe(1);
  });

  it("期限切れから戻した登録は reactivated:true で 200 (再開の道が塞がらない)", async () => {
    enrolledIds.add("stage-a");
    vi.mocked(startSelfEnrollment).mockResolvedValueOnce({
      row: { id: "enr-stage-a", status: "active" },
      created: false,
      reactivated: true,
    } as Awaited<ReturnType<typeof startSelfEnrollment>>);
    const res = await start("stage-a");
    expect(res.status).toBe(200);
    const body = (await res.json()) as { created: boolean; reactivated: boolean };
    expect(body).toMatchObject({ created: false, reactivated: true });
    // 登録が動いた (= 再開した) ので監査には残す。
    expect(recordAudit).toHaveBeenCalledWith(
      {},
      caller,
      expect.objectContaining({
        action: "stage_self_start",
        metadata: expect.objectContaining({ reactivated: true }),
      }),
    );
  });

  it("何も動かない 2 度目の「始める」は監査に積まない", async () => {
    await start("stage-a");
    vi.mocked(recordAudit).mockClear();
    expect((await start("stage-a")).status).toBe(200);
    expect(recordAudit).not.toHaveBeenCalled();
  });

  it("進行中 (active) の星は再開として通す", async () => {
    vi.mocked(loadSkillMapSource).mockImplementation(async () => ({
      ...pathSource(),
      activeStageId: "stage-b",
      activeStageSource: "chosen" as const,
    }));
    const res = await start("stage-b");
    expect(res.status).toBe(200);
    expect(((await res.json()) as { state: string }).state).toBe("active");
  });

  it("クリア済みの星は 400 (理由はそのまま返す)", async () => {
    vi.mocked(loadSkillMapSource).mockImplementation(async () => pathSource(["stage-a"]));
    const res = await start("stage-a");
    expect(res.status).toBe(400);
    expect(await errorOf(res)).toContain("完了済み");
    expect(startSelfEnrollment).not.toHaveBeenCalled();
  });

  it("ロック星は 400 で、見えている前提の名前を返す", async () => {
    const res = await start("stage-b");
    expect(res.status).toBe(400);
    expect(await errorOf(res)).toBe("stage-a のステージ を完了すると始められます");
    expect(startSelfEnrollment).not.toHaveBeenCalled();
  });

  it("旧腕試しで開いた星は前提を終えていなくても始められる", async () => {
    vi.mocked(loadSkillMapSource).mockImplementation(async () => ({
      ...pathSource(),
      unlockedStageIds: new Set(["stage-b"]),
    }));
    const res = await start("stage-b");
    expect(res.status).toBe(200);
    const body = (await res.json()) as { state: string; created: boolean };
    expect(body).toMatchObject({ state: "unlocked", created: true });
    expect(startSelfEnrollment).toHaveBeenCalledWith({}, caller, "stage-b");
  });

  it("前提が未完了でも受講登録があるステージはその登録で再開できる", async () => {
    enrolledIds.add("stage-far");
    const res = await start("stage-far");
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ state: "unlocked", created: false });
    expect(enrolledIds.size).toBe(1);
  });

  it("前提が視界の外にあるロック星では、前提名をテーマ名に伏せる", async () => {
    // stage-b2 は 1 歩先 (full) で解放条件が出るが、その前提 stage-deep は視界の外。
    const res = await start("stage-b2");
    expect(res.status).toBe(400);
    const message = await errorOf(res);
    // 見えている前提はそのまま、霧の前提はテーマ名に落ちる。
    expect(message).toContain("stage-a のステージ");
    expect(message).not.toContain("stage-deep");
    expect(message).toContain("テーマX");
  });

  it("霧より先の星は汎用文言の 400 (存在しない星と区別しない)", async () => {
    const fog = await start("stage-far");
    const missing = await start("does-not-exist");
    expect(fog.status).toBe(400);
    expect(missing.status).toBe(400);
    expect(await errorOf(fog)).toBe(await errorOf(missing));
    expect(startSelfEnrollment).not.toHaveBeenCalled();
  });

  it("霧の 400 はフォーカス切り替えの 400 と同じ文言", async () => {
    const started = await start("stage-far");
    const focus = await putFocus({ stageId: "stage-far" });
    expect(focus.status).toBe(400);
    expect(await errorOf(started)).toBe(await errorOf(focus));
  });

  it("講師も受講者と同じく自分で始められる (受講者の画面で確かめるため)", async () => {
    caller = { ...BASE_CALLER, role: "admin" };
    const res = await start("stage-a");
    expect(res.status).toBe(200);
    expect(startSelfEnrollment).toHaveBeenCalled();
  });

  it("管理者は受講者と同じく自分で始められる", async () => {
    caller = { ...BASE_CALLER, role: "admin" };
    expect((await start("stage-a")).status).toBe(200);
  });

  it("登録を読み戻せなければ 500 (「始まった」と言わない)", async () => {
    vi.mocked(startSelfEnrollment).mockResolvedValueOnce({
      row: undefined,
      created: false,
      reactivated: false,
    });
    expect((await start("stage-a")).status).toBe(500);
  });
});

describe("POST /api/stages/:id/staff-enroll", () => {
  function staffEnroll(stageId = "stage-c", auth = true) {
    return app.request(
      `/api/stages/${stageId}/staff-enroll`,
      { method: "POST", headers: auth ? { Authorization: "Bearer test" } : {} },
      env,
    );
  }

  beforeEach(() => {
    caller = { ...BASE_CALLER, role: "admin" };
    vi.mocked(loadStaffEnrollableStage).mockResolvedValue({ id: "stage-c", slug: "stage-c" });
  });

  it.each(["admin"] as const)("%s は前提未完了・霧の星でも確認用に登録できる", async (role) => {
    caller = { ...BASE_CALLER, role };
    const res = await staffEnroll();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      enrollment: { id: "enr-stage-c" },
      created: true,
      reactivated: false,
    });
    expect(loadStaffEnrollableStage).toHaveBeenCalledWith({}, "stage-c");
    expect(startSelfEnrollment).toHaveBeenCalledWith({}, caller, "stage-c");
    expect(loadSkillMapSource).not.toHaveBeenCalled();
  });

  it("受講者は 403 で登録しない", async () => {
    caller = { ...BASE_CALLER };
    expect((await staffEnroll()).status).toBe(403);
    expect(startSelfEnrollment).not.toHaveBeenCalled();
    expect(loadStaffEnrollableStage).not.toHaveBeenCalled();
  });

  it("認証が無ければ 401", async () => {
    expect((await staffEnroll("stage-c", false)).status).toBe(401);
    expect(startSelfEnrollment).not.toHaveBeenCalled();
  });

  it("対象外のステージは 404", async () => {
    vi.mocked(loadStaffEnrollableStage).mockResolvedValueOnce(null);
    const res = await staffEnroll();
    expect(res.status).toBe(404);
    expect(await errorOf(res)).toBe("ステージが見つかりません");
    expect(startSelfEnrollment).not.toHaveBeenCalled();
  });

  it("登録作成は staff 経由として監査に残し、2 度目は残さない", async () => {
    expect((await staffEnroll()).status).toBe(200);
    expect(recordAudit).toHaveBeenCalledWith({}, caller, {
      action: "stage_self_start",
      targetType: "enrollment",
      targetId: "enr-stage-c",
      ip: null,
      metadata: { stage_id: "stage-c", via: "staff", created: true, reactivated: false },
    });
    vi.mocked(recordAudit).mockClear();
    const again = await staffEnroll();
    expect(again.status).toBe(200);
    expect(await again.json()).toMatchObject({ created: false, reactivated: false });
    expect(recordAudit).not.toHaveBeenCalled();
  });

  it("期限切れの再開も監査に残す", async () => {
    vi.mocked(startSelfEnrollment).mockResolvedValueOnce({
      row: { id: "enr-stage-c" },
      created: false,
      reactivated: true,
    } as Awaited<ReturnType<typeof startSelfEnrollment>>);
    const res = await staffEnroll();
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ created: false, reactivated: true });
    expect(recordAudit).toHaveBeenCalledWith(
      {},
      caller,
      expect.objectContaining({
        action: "stage_self_start",
        metadata: { stage_id: "stage-c", via: "staff", created: false, reactivated: true },
      }),
    );
  });

  it("登録を読み戻せなければ 500", async () => {
    vi.mocked(startSelfEnrollment).mockResolvedValueOnce({
      row: undefined,
      created: false,
      reactivated: false,
    });
    expect((await staffEnroll()).status).toBe(500);
    expect(recordAudit).not.toHaveBeenCalled();
  });
});

describe("PUT /api/skill-map/active-stage", () => {
  beforeEach(() => {
    enrolledIds.add("stage-a");
  });

  it("認証が無ければ 401", async () => {
    const res = await putFocus({ stageId: "stage-a" }, false);
    expect(res.status).toBe(401);
  });

  it("受講登録のあるステージなら保存される", async () => {
    const res = await putFocus({ stageId: "stage-a" });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ active_stage_id: "stage-a" });
    expect(saveFocusStageId).toHaveBeenCalledWith({}, caller, "stage-a");
  });

  it("受講登録の無いステージは 400 で保存しない", async () => {
    const res = await putFocus({ stageId: "stage-not-mine" });
    expect(res.status).toBe(400);
    expect(saveFocusStageId).not.toHaveBeenCalled();
  });

  it("null はフォーカス解除として受け付ける", async () => {
    const res = await putFocus({ stageId: null });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ active_stage_id: null });
    expect(saveFocusStageId).toHaveBeenCalledWith({}, caller, null);
  });

  it("解除は道を評価せずに通す (現在地を見失っていても外せる)", async () => {
    // 迷子になったフォーカスを外すのが目的なので、評価器の判定に巻き込まれない。
    vi.mocked(loadSkillMapSource).mockRejectedValue(new Error("読めない"));
    const res = await putFocus({ stageId: null });
    expect(res.status).toBe(200);
    expect(loadSkillMapSource).not.toHaveBeenCalled();
    expect(saveFocusStageId).toHaveBeenCalledWith({}, caller, null);
  });

  it("クリア済みのステージは 400 で保存しない", async () => {
    // 読み出し側 (resolveActiveStage) はクリア済みのフォーカスを導出へ落とすので、
    // 保存を許すと「保存したのに反映されない」書き込みになる。
    vi.mocked(loadSkillMapSource).mockResolvedValueOnce(pathSource(["stage-a"]));
    const res = await putFocus({ stageId: "stage-a" });
    expect(res.status).toBe(400);
    expect(saveFocusStageId).not.toHaveBeenCalled();
  });

  it("前提が未完了でも、受講登録があるステージをフォーカスできる", async () => {
    enrolledIds.add("stage-fog");
    const res = await putFocus({ stageId: "stage-fog" });
    expect(res.status).toBe(200);
    expect(saveFocusStageId).toHaveBeenCalledWith({}, caller, "stage-fog");
  });

  it("道に載っていない受講済みステージと未受講ステージは同じ 400 を返す", async () => {
    enrolledIds.add("stage-unpublished");
    const unavailable = await putFocus({ stageId: "stage-unpublished" });
    const unknown = await putFocus({ stageId: "stage-not-mine" });
    expect(unavailable.status).toBe(400);
    expect(unavailable.status).toBe(unknown.status);
    expect(await unavailable.json()).toEqual(await unknown.json());
  });

  it("道に載っていないステージも 400 (公開されていない星をフォーカスにしない)", async () => {
    enrolledIds.add("stage-unpublished");
    const res = await putFocus({ stageId: "stage-unpublished" });
    expect(res.status).toBe(400);
    expect(saveFocusStageId).not.toHaveBeenCalled();
  });

  it("stageId が無ければ 400", async () => {
    const res = await putFocus({});
    expect(res.status).toBe(400);
  });

  it("読み出しが落ちたらエラー応答にする", async () => {
    vi.mocked(loadEnrolledStageIds).mockRejectedValueOnce(
      new ApiError("プロフィールが見つかりません", 403),
    );
    const res = await putFocus({ stageId: "stage-a" });
    expect(res.status).toBe(403);
  });
});
