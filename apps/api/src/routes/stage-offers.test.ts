import type {
  AdminStageOffersResponse,
  StageOffersMineResponse,
  StagePurchaseResponse,
} from "@stella/shared/points";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { getDb } from "../db/client.js";
import type { Env } from "../env.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { loadSkillMapSource } from "../lib/skill-map-data.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { skillMapRoute } from "./skill-map.js";
import { stageGrantsRoute } from "./stage-grants.js";
import { stageOffersRoute } from "./stage-offers.js";
import { stageStartRoute } from "./stage-start.js";

const secret = "stage-offers-secret";
const mine = "/api/stage-offers/mine";
const admin = "/api/admin/stage-offers";
const map = "/api/skill-map/mine?tiers=7";
let database: ReturnType<typeof sqliteD1>;
let app: ReturnType<typeof mountTestApp>["app"];
let env: Env;

beforeEach(() => {
  database = sqliteD1();
  database.sqlite.exec(`
    INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
    INSERT INTO profiles (id, tenant_id, role, display_name, created_at) VALUES
      ('learner', 'ses', 'student', '受講者', 1), ('admin', 'ses', 'admin', '管理者', 1),
      ('guest', 'ses', 'guest', 'ゲスト', 1);
    INSERT INTO stages (id, tenant_id, slug, title, category, status, audience, prerequisites, created_at, updated_at) VALUES
      ('base', 'ses', 'base', '基礎', 'Basic', 'published', 'catalog', '[]', 1, 1),
      ('paid', 'ses', 'paid', '購入', 'Basic', 'published', 'granted', '["base"]', 1, 1),
      ('auto', 'ses', 'auto', '自動', 'Basic', 'published', 'granted', '["base"]', 1, 1),
      ('draft', 'ses', 'draft', '草稿', 'Basic', 'draft', 'granted', '["base"]', 1, 1),
      ('retired', 'ses', 'it-basics', '退役', 'Basic', 'published', 'granted', '["base"]', 1, 1);
    UPDATE stages SET thumbnail_path = 'thumbnails/paid.webp', can_do = '課題を作る' WHERE id = 'paid';
    INSERT INTO stage_offers (stage_id, mode, price, created_at, updated_at) VALUES
      ('paid', 'purchase', 500, 1, 1), ('auto', 'auto', 0, 1, 1);
  `);
  env = { DB: database.binding, AUTH_JWT_SECRET: secret } as Env;
  app = mountTestApp(env, stageOffersRoute, skillMapRoute, stageGrantsRoute, stageStartRoute).app;
});

afterEach(() => {
  vi.restoreAllMocks();
  database.sqlite.close();
});

async function call(path: string, method = "GET", body?: object, user = "learner") {
  const token = user ? await signAccessToken(secret, user, `${user}@example.test`) : undefined;
  return request(app, env, path, { token, method, body: JSON.stringify(body) });
}

const purchase = (price = 500, stage = "paid") =>
  call(`/api/stage-offers/${stage}/purchase`, "POST", { price });

async function offers() {
  const response = await call(mine);
  expect(response.status).toBe(200);
  return (await json<StageOffersMineResponse>(response)).stage_offers;
}

function complete(stage = "base") {
  database.sqlite
    .prepare(`
    INSERT INTO enrollments (id, tenant_id, user_id, stage_id, status, enrolled_at, completed_at)
      VALUES (?, 'ses', 'learner', ?, 'completed', 1, 1)
  `)
    .run(stage, stage);
}

function awardPoints(amount: number) {
  database.sqlite.exec(`
    INSERT INTO point_accounts (user_id, started_on, created_at, updated_at)
      VALUES ('learner', '2026-11-28', 1, 1);
  `);
  database.sqlite
    .prepare(`
    INSERT INTO point_ledger (id, user_id, kind, ref_key, delta, created_at)
      VALUES ('credit', 'learner', 'adjust', 'credit', ?, 1)
  `)
    .run(amount);
}

const acquired = () =>
  database.sqlite
    .prepare(
      "SELECT stage_id, profile_id, source, price_paid FROM stage_entitlements ORDER BY stage_id",
    )
    .all();
const purchases = () =>
  database.sqlite
    .prepare("SELECT stage_id, ref_key, delta FROM point_ledger WHERE kind = 'purchase'")
    .all();

it("ログインと自己学習のロールを要し、口座を作らない", async () => {
  expect((await call(mine, "GET", undefined, "")).status).toBe(401);
  expect((await call(mine, "GET", undefined, "guest")).status).toBe(403);
  expect(
    (await call("/api/stage-offers/paid/purchase", "POST", { price: 500 }, "guest")).status,
  ).toBe(403);
  expect((await call(mine, "GET", undefined, "admin")).status).toBe(200);
  expect(await offers()).toEqual({ balance: 0, offers: [] });
  expect(database.sqlite.prepare("SELECT * FROM point_accounts").all()).toEqual([]);
});

it("前提の修了後にだけ購入候補を出し、自動公開を一度だけ記録する", async () => {
  expect(await offers()).toEqual({ balance: 0, offers: [] });
  expect((await purchase()).status).toBe(404);
  expect(acquired()).toEqual([]);
  complete();
  expect(await offers()).toEqual({
    balance: 0,
    offers: [
      expect.objectContaining({
        stage_id: "paid",
        price: 500,
        affordable: false,
        can_do: "課題を作る",
        thumbnail_path: "thumbnails/paid.webp",
        has_thumbnail: true,
      }),
    ],
  });
  await offers();
  expect(acquired()).toEqual([
    { stage_id: "auto", profile_id: "learner", source: "auto", price_paid: 0 },
  ]);
});

it("個々の候補を足して評価し、閲覧権限のない親や島の先は出さない", async () => {
  const { sqlite } = database;
  sqlite.exec(`
    UPDATE stages SET prerequisites = '["auto"]' WHERE id = 'paid';
    UPDATE stage_offers SET mode = 'purchase', price = 100 WHERE stage_id = 'auto';
    INSERT INTO stages (id, tenant_id, slug, title, category, status, audience, prerequisites, created_at, updated_at)
      VALUES ('island', 'ses', 'python-extra', '島のステージ', 'Python', 'published', 'granted', '["base"]', 1, 1);
    INSERT INTO stage_offers (stage_id, mode, price, created_at, updated_at) VALUES ('island', 'purchase', 100, 1, 1);
  `);
  complete();
  complete("auto");
  expect(await offers()).toEqual({ balance: 0, offers: [] });
  expect((await purchase()).status).toBe(404);
  expect((await purchase(100, "island")).status).toBe(404);
});

it("購入を台帳と取得記録に残し、案内を伴わずマップで開始可能になる", async () => {
  complete();
  awardPoints(600);
  const response = await purchase();
  expect(response.status).toBe(200);
  expect(await json<StagePurchaseResponse>(response)).toEqual({
    purchase: { stage_id: "paid", price_paid: 500, balance: 100 },
  });
  expect(purchases()).toEqual([{ stage_id: "paid", ref_key: "paid", delta: -500 }]);
  expect(acquired()).toEqual([
    { stage_id: "paid", profile_id: "learner", source: "purchase", price_paid: 500 },
  ]);
  expect(database.sqlite.prepare("SELECT stage_id FROM enrollments").all()).toEqual([
    { stage_id: "base" },
  ]);
  expect(database.sqlite.prepare("SELECT action FROM audit_logs").all()).toEqual([
    { action: "stage_purchase" },
  ]);
  expect((await purchase()).status).toBe(409);

  const responseMap = await call(map);
  expect(responseMap.status).toBe(200);
  expect(await responseMap.json()).toMatchObject({
    skill_map: { unguided_next_stage_ids: expect.arrayContaining(["auto", "paid"]) },
  });
  const source = await loadSkillMapSource(getDb(env), {
    id: "learner",
    role: "student",
    name: "受講者",
    email: null,
  });
  expect(source.guidedStageIds).toEqual(new Set());
  expect(await (await call("/api/stage-grants/mine")).json()).toEqual({ stages: [] });
  expect((await call("/api/stages/paid/start", "POST")).status).toBe(200);
  expect(
    database.sqlite.prepare("SELECT status FROM enrollments WHERE stage_id = 'paid'").get(),
  ).toEqual({
    status: "active",
  });
});

it("価格違いと残高不足は 409 で購入を書かない", async () => {
  complete();
  awardPoints(400);
  const different = await purchase(400);
  expect(different.status).toBe(409);
  expect(await different.json()).toEqual({ error: "価格が変わりました" });
  const insufficient = await purchase();
  expect(insufficient.status).toBe(409);
  expect(await insufficient.json()).toEqual({ error: "ポイントが足りません" });
  expect(purchases()).toEqual([]);
  expect(acquired()).toEqual([]);
  expect(database.sqlite.prepare("SELECT balance FROM point_accounts").get()).toEqual({
    balance: 400,
  });
});

it.each([
  ["価格変更", "UPDATE stage_offers SET price = 600 WHERE stage_id = 'paid'", 409],
  ["提供の取り下げ", "DELETE FROM stage_offers WHERE stage_id = 'paid'", 404],
  [
    "別の支払い",
    "INSERT INTO point_ledger (id, user_id, kind, ref_key, delta, created_at) VALUES ('debit', 'learner', 'adjust', 'debit', -150, 2)",
    409,
  ],
  [
    "取得済み",
    "INSERT INTO stage_entitlements (stage_id, profile_id, source, acquired_at) VALUES ('paid', 'learner', 'auto', 2)",
    409,
  ],
])("購入直前に %s があっても台帳と権利は食い違わない", async (_label, change, status) => {
  complete();
  awardPoints(600);
  const batch = env.DB.batch.bind(env.DB);
  vi.spyOn(env.DB, "batch").mockImplementationOnce((statements) => {
    database.sqlite.exec(change);
    return batch(statements);
  });
  expect((await purchase()).status).toBe(status);
  expect(purchases()).toEqual([]);
  expect(acquired().map((row) => row.source)).toEqual(_label === "取得済み" ? ["auto"] : []);
  expect(database.sqlite.prepare("SELECT balance FROM point_accounts").get()).toEqual({
    balance: _label === "別の支払い" ? 450 : 600,
  });
});

it("マップを開いたときも前提の修了後にだけ自動公開し、提供終了後も取得を保つ", async () => {
  expect((await call(map)).status).toBe(200);
  expect(acquired()).toEqual([]);
  complete();
  const first = await call(map);
  expect(first.status).toBe(200);
  expect(await first.json()).toMatchObject({ skill_map: { unguided_next_stage_ids: ["auto"] } });
  expect((await call(map)).status).toBe(200);
  expect(acquired()).toHaveLength(1);
  expect((await call(`${admin}/auto`, "DELETE", undefined, "admin")).status).toBe(200);
  expect(await (await call(map)).json()).toMatchObject({
    skill_map: { unguided_next_stage_ids: ["auto"] },
  });
  expect(acquired()).toHaveLength(1);
});

it("管理 API は権限と入力を検証し、受講者の取得だけを数えて監査する", async () => {
  expect((await call(admin)).status).toBe(403);
  expect((await call(`${admin}/paid`, "PUT", { mode: "auto" })).status).toBe(403);
  expect((await call(`${admin}/paid`, "DELETE")).status).toBe(403);
  for (const body of [
    { mode: "other" },
    { mode: "auto", price: 1 },
    ...[0, 100001, 1.5, "12"].map((price) => ({ mode: "purchase", price })),
  ]) {
    expect((await call(`${admin}/paid`, "PUT", body, "admin")).status).toBe(400);
  }
  expect((await call(`${admin}/base`, "PUT", { mode: "auto" }, "admin")).status).toBe(400);
  expect((await call(`${admin}/retired`, "PUT", { mode: "auto" }, "admin")).status).toBe(404);
  expect((await call(`${admin}/missing`, "PUT", { mode: "auto" }, "admin")).status).toBe(404);
  expect(
    (await call(`${admin}/draft`, "PUT", { mode: "purchase", price: 100000 }, "admin")).status,
  ).toBe(200);
  expect((await call(`${admin}/draft`, "PUT", { mode: "auto" }, "admin")).status).toBe(200);

  complete();
  awardPoints(500);
  expect((await purchase()).status).toBe(200);
  await offers();
  database.sqlite.exec(`
    INSERT INTO stage_entitlements (stage_id, profile_id, source, acquired_at)
      VALUES ('paid', 'admin', 'purchase', 2), ('auto', 'admin', 'auto', 2);
  `);
  const response = await call(admin, "GET", undefined, "admin");
  expect(response.status).toBe(200);
  expect((await json<AdminStageOffersResponse>(response)).stage_offers).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ stage_id: "paid", purchase_count: 1, auto_count: 0 }),
      expect.objectContaining({ stage_id: "auto", purchase_count: 0, auto_count: 1 }),
      expect.objectContaining({
        stage_id: "draft",
        mode: "auto",
        price: 0,
        status: "draft",
        purchase_count: 0,
        auto_count: 0,
      }),
    ]),
  );
  expect((await call(`${admin}/paid`, "DELETE", undefined, "admin")).status).toBe(200);
  expect(acquired()).toHaveLength(4);
  expect(database.sqlite.prepare("SELECT action FROM audit_logs ORDER BY rowid").all()).toEqual([
    { action: "stage_offer_update" },
    { action: "stage_offer_update" },
    { action: "stage_purchase" },
    { action: "stage_offer_delete" },
  ]);
});

it("旧腕試しで開始できるステージも購入できる", async () => {
  database.sqlite.exec(`
    INSERT INTO stage_unlocks (id, tenant_id, user_id, stage_id, via, unlocked_at)
      VALUES ('legacy-unlock', 'ses', 'learner', 'paid', 'skill_check', 1);
  `);
  awardPoints(500);
  expect((await offers()).offers).toEqual([
    expect.objectContaining({ stage_id: "paid", affordable: true }),
  ]);
  expect((await purchase()).status).toBe(200);
});

it("自動公開の書き込みに失敗してもマップを返す", async () => {
  complete();
  database.sqlite.exec(`
    CREATE TRIGGER reject_auto BEFORE INSERT ON stage_entitlements
    BEGIN
      SELECT RAISE(ABORT, 'test failure');
    END;
  `);
  const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
  const response = await call(map);
  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({ skill_map: { unguided_next_stage_ids: [] } });
  expect(acquired()).toEqual([]);
  expect(log).toHaveBeenCalledWith(
    "[stage-offers] ステージの自動公開に失敗しました",
    expect.any(Error),
  );
});
