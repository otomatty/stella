import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { afterEach, beforeEach, expect, it } from "vitest";

import { sqliteD1 } from "../testing/sqlite-d1.js";

const tag = "0100_stage_offers";
const migration = readFileSync(new URL(`../../drizzle/${tag}.sql`, import.meta.url), "utf8");
let database: ReturnType<typeof sqliteD1>;

beforeEach(() => {
  database = sqliteD1({ beforeMigration: tag });
  database.sqlite.exec(`
    INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
    INSERT INTO profiles (id, tenant_id, role, display_name, created_at) VALUES
      ('learner', 'ses', 'student', '受講者', 1), ('admin', 'ses', 'admin', '管理者', 1);
    INSERT INTO stages (id, tenant_id, slug, title, audience, created_at, updated_at) VALUES
      ('extra', 'ses', 'extra', '追加', 'granted', 1, 1),
      ('second', 'ses', 'second', '追加2', 'granted', 1, 1);
    INSERT INTO stage_grants (id, tenant_id, stage_id, profile_id, message, granted_at)
      VALUES ('grant', 'ses', 'extra', 'learner', '既存の案内', 1);
    INSERT INTO groups (id, name, created_at, updated_at) VALUES ('group', 'Group', 1, 1);
    INSERT INTO group_members (group_id, profile_id, joined_at) VALUES ('group', 'learner', 1);
    INSERT INTO group_stages (group_id, stage_id) VALUES ('group', 'extra');
  `);
});

afterEach(() => database.sqlite.close());

it("0100: 既存の割り当てを保ったまま、4 種類の閲覧権限を返す", () => {
  const { sqlite } = database;
  const grants = sqlite.prepare("SELECT * FROM stage_grants").all();
  sqlite.exec(migration);
  expect(sqlite.prepare("SELECT * FROM stage_grants").all()).toEqual(grants);
  sqlite.exec(`
    INSERT INTO stage_entitlements (stage_id, profile_id, source, price_paid, acquired_at)
      VALUES ('extra', 'learner', 'purchase', 500, 2), ('second', 'learner', 'auto', 0, 2);
  `);
  expect(sqlite.prepare("SELECT * FROM effective_stage_access ORDER BY source").all()).toEqual([
    { stage_id: "second", profile_id: "learner", source: "auto" },
    { stage_id: "extra", profile_id: "learner", source: "grant" },
    { stage_id: "extra", profile_id: "learner", source: "group" },
    { stage_id: "extra", profile_id: "learner", source: "purchase" },
  ]);
  expect(sqlite.prepare("SELECT * FROM effective_stage_grants").all()).toHaveLength(2);
});

it("0100: 提供方法・価格と取得の種別・支払額に CHECK が効く", () => {
  const { sqlite } = database;
  sqlite.exec(migration);
  const offer = sqlite.prepare(`
    INSERT INTO stage_offers (stage_id, mode, price, created_at, updated_at)
      VALUES ('extra', ?, ?, 1, 1)
  `);
  for (const [mode, price] of [
    ["purchase", 0],
    ["purchase", 100001],
    ["purchase", 1.5],
    ["auto", 1],
    ["other", 10],
  ] as const) {
    expect(() => offer.run(mode, price)).toThrow(/CHECK.*stage_offers_price_check/);
  }
  offer.run("purchase", 100000);
  const entitlement = sqlite.prepare(`
    INSERT INTO stage_entitlements (stage_id, profile_id, source, price_paid, acquired_at)
      VALUES ('extra', 'learner', ?, ?, 2)
  `);
  expect(() => entitlement.run("grant", 0)).toThrow(/CHECK.*stage_entitlements_source_check/);
  expect(() => entitlement.run("purchase", -1)).toThrow(/CHECK.*stage_entitlements_price_check/);
  entitlement.run("purchase", 1);
  expect(() => entitlement.run("auto", 0)).toThrow(/UNIQUE/);
});

it("0100: ステージとプロフィールの削除に追随する", () => {
  const { sqlite } = database;
  sqlite.exec(migration);
  sqlite.exec(`
    INSERT INTO stage_offers (stage_id, mode, price, updated_by, created_at, updated_at)
      VALUES ('extra', 'purchase', 500, 'admin', 1, 1), ('second', 'auto', 0, 'learner', 1, 1);
    INSERT INTO stage_entitlements (stage_id, profile_id, source, acquired_at)
      VALUES ('extra', 'admin', 'purchase', 2), ('second', 'learner', 'auto', 2);
    DELETE FROM profiles WHERE id = 'learner';
  `);
  expect(sqlite.prepare("SELECT profile_id FROM stage_entitlements").all()).toEqual([
    { profile_id: "admin" },
  ]);
  expect(
    sqlite.prepare("SELECT updated_by FROM stage_offers WHERE stage_id = 'second'").get(),
  ).toEqual({
    updated_by: null,
  });
  sqlite.exec("DELETE FROM stages WHERE id = 'extra'");
  expect(sqlite.prepare("SELECT * FROM stage_entitlements").all()).toEqual([]);
  expect(sqlite.prepare("SELECT stage_id FROM stage_offers").all()).toEqual([
    { stage_id: "second" },
  ]);
});
