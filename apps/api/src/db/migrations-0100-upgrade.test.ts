import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { sqliteD1 } from "../testing/sqlite-d1.js";

const TAG = "0100_points";
const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");
let database: ReturnType<typeof sqliteD1>;

beforeEach(() => {
  database = sqliteD1({ beforeMigration: TAG });
  database.sqlite.exec(`
    INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
    INSERT INTO profiles (id, tenant_id, display_name, created_at) VALUES
      ('learner', 'ses', '受講者', 1), ('other', 'ses', '別の受講者', 1);
    INSERT INTO stages (id, tenant_id, slug, title, created_at, updated_at)
      VALUES ('stage', 'ses', 'test-stage', 'テスト', 1, 1);
  `);
  database.sqlite.exec(migration);
});
afterEach(() => database.sqlite.close());

function createAccount() {
  database.sqlite.exec(`
    INSERT INTO point_accounts (user_id, started_on, created_at, updated_at)
      VALUES ('learner', '2026-11-28', 1, 1);
  `);
}

const account = () =>
  database.sqlite
    .prepare(
      "SELECT balance, earned_total, updated_at FROM point_accounts WHERE user_id = 'learner'",
    )
    .get();

const insert = `INSERT INTO point_ledger (id, user_id, delta, kind, ref_key, created_at)
  VALUES (?, ?, ?, ?, ?, ?)`;

describe("0100: ポイント台帳", () => {
  it("既存のプロフィールに口座を作らず、口座がない利用者への台帳 INSERT を拒否する", () => {
    expect(database.sqlite.prepare("SELECT * FROM point_accounts").all()).toEqual([]);
    expect(() =>
      database.sqlite.prepare(insert).run("entry", "other", 10, "mission", "lesson", 2),
    ).toThrow(/point account required/);
    expect(database.sqlite.prepare("SELECT * FROM point_ledger").all()).toEqual([]);
  });

  it("台帳に追記すると残高と獲得累計が動き、負の差分でも累計は減らない", () => {
    createAccount();
    database.sqlite.prepare(insert).run("earned", "learner", 10, "mission", "lesson", 2);
    expect(account()).toEqual({ balance: 10, earned_total: 10, updated_at: 2 });
    database.sqlite.prepare(insert).run("spent", "learner", -10, "purchase", "stage", 3);
    expect(account()).toEqual({ balance: 0, earned_total: 10, updated_at: 3 });
  });

  it("同じ種別と参照は一意で、拒否した行は残高に反映されない", () => {
    createAccount();
    database.sqlite.prepare(insert).run("first", "learner", 10, "mission", "lesson", 2);
    expect(() =>
      database.sqlite.prepare(insert).run("duplicate", "learner", 10, "mission", "lesson", 3),
    ).toThrow(/UNIQUE/);
    expect(account()).toEqual({ balance: 10, earned_total: 10, updated_at: 2 });
  });

  it("残高不足の INSERT で先行する付与も含めて batch を巻き戻す", async () => {
    createAccount();
    await expect(
      database.binding.batch([
        database.binding.prepare(insert).bind("earned", "learner", 10, "mission", "lesson", 2),
        database.binding.prepare(insert).bind("spent", "learner", -11, "purchase", "stage", 3),
      ]),
    ).rejects.toThrow(/CHECK.*point_accounts_balance_check/);
    expect(account()).toEqual({ balance: 0, earned_total: 0, updated_at: 1 });
    expect(database.sqlite.prepare("SELECT * FROM point_ledger").all()).toEqual([]);
  });

  it("ゼロの差分と未知の種別を拒否する", () => {
    createAccount();
    expect(() =>
      database.sqlite.prepare(insert).run("zero", "learner", 0, "adjust", "ref", 2),
    ).toThrow(/CHECK.*point_ledger_delta_check/);
    expect(() =>
      database.sqlite.prepare(insert).run("unknown", "learner", 10, "unknown", "ref", 2),
    ).toThrow(/CHECK.*point_ledger_kind_check/);
  });

  it("ステージ削除で台帳の参照を外し、プロフィール削除で口座と台帳を削除する", () => {
    createAccount();
    database.sqlite.exec(`
      INSERT INTO point_ledger (id, user_id, delta, kind, ref_key, stage_id, created_at)
        VALUES ('clear', 'learner', 100, 'stage_clear', 'stage', 'stage', 2);
      DELETE FROM stages WHERE id = 'stage';
    `);
    expect(database.sqlite.prepare("SELECT ref_key, stage_id FROM point_ledger").all()).toEqual([
      { ref_key: "stage", stage_id: null },
    ]);
    database.sqlite.exec("DELETE FROM profiles WHERE id = 'learner'");
    expect(database.sqlite.prepare("SELECT * FROM point_accounts").all()).toEqual([]);
    expect(database.sqlite.prepare("SELECT * FROM point_ledger").all()).toEqual([]);
  });
});
