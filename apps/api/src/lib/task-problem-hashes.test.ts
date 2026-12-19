import { encodeProblemHashes, problemFingerprints } from "@stella/shared/tasks/problems";
import { afterEach, describe, expect, it } from "vitest";
import { getDb } from "../db/client.js";
import { sections, stages, taskRevisions, tasks, tenants } from "../db/schema.js";
import type { Env } from "../env.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import {
  countableProblemResults,
  loadProblemRevisionHashes,
  parseHashes,
} from "./task-problem-hashes.js";
import { readTaskDefinition } from "./task-problem-submission.js";

const TASK = "stage/unit/calc";
const CURRENT = "c".repeat(64);
const OLD = "b".repeat(64);
const KEPT = "a".repeat(64);

const retiredDefinition = {
  runner: "dotnet-test",
  problems: [{ id: "q1", title: "問1" }],
  skills: { assesses: ["addition"] },
};

it("退役した runner の定義は問題なしとして読み、評価するスキルは残す", () => {
  expect(readTaskDefinition(JSON.stringify(retiredDefinition))).toEqual({
    problems: null,
    assesses: ["addition"],
  });
});

describe("parseHashes", () => {
  it("版 3 は全項目が 64 桁のときだけ使い、1 つでも壊れていたら捨てる", () => {
    expect(
      parseHashes(JSON.stringify({ version: 3, hashes: { q1: "broken", q2: KEPT } })),
    ).toBeUndefined();
    expect(parseHashes(JSON.stringify({ version: 3, hashes: { q1: "broken" } }))).toBeUndefined();
    expect(parseHashes(JSON.stringify({ version: 3, hashes: { q1: KEPT } }))).toEqual({ q1: KEPT });
  });

  it("版 2 は全項目が有効でも計算し直す", () => {
    expect(parseHashes(JSON.stringify({ version: 2, hashes: { q1: KEPT } }))).toBeUndefined();
  });
});

it("改訂後に別の問題から参照しても合格を数え、参照先が変われば数えない", () => {
  const credit = {
    problemId: "price",
    source: "tests" as const,
    contentHash: "before",
    creditHash: OLD,
    path: "src/previous.js",
    code: "",
  };
  const consumer = {
    problemId: "order",
    source: "tests" as const,
    contentHash: OLD,
    path: "src/order.js",
    code: 'import {price} from "./price.js";',
  };
  const current = {
    hashes: { order: KEPT, price: KEPT },
    files: new Set(["src/price.js", "src/order.js"]),
    owners: new Map([
      ["src/price.js", "price"],
      ["src/order.js", "order"],
    ]),
  };
  const revisions = new Map([
    [OLD, current],
    [CURRENT, current],
  ]);
  expect(countableProblemResults([credit, consumer], CURRENT, false, revisions)).toEqual([
    credit,
    consumer,
  ]);
  revisions.set(CURRENT, { ...current, hashes: { ...current.hashes, price: CURRENT } });
  expect(countableProblemResults([credit, consumer], CURRENT, false, revisions)).toEqual([]);
});

describe("loadProblemRevisionHashes", () => {
  let database: ReturnType<typeof sqliteD1>;

  afterEach(() => database?.sqlite.close());

  async function seed(
    stored: string | null,
    {
      oldFiles = {},
      currentFiles = {},
      folder = false,
      retired,
    }: {
      oldFiles?: Record<string, string>;
      currentFiles?: Record<string, string>;
      folder?: boolean;
      retired?: "bundle" | "definition-only";
    } = {},
  ) {
    database = sqliteD1();
    const db = getDb({ DB: database.binding } as Env);
    const problems = [{ id: "q1", title: "問1", ...(folder ? { folder: true as const } : {}) }];
    const manifest = {
      id: TASK,
      schemaVersion: 1,
      title: "計算",
      kind: "basic",
      runner: "node-test" as const,
      problems,
      submit: { files: ["src/**/*.js"] },
      checks: { lint: false, format: false },
    };
    const files = {
      [folder ? "src/q1/main.js" : "src/q1.js"]: Buffer.from("export const value = 0;\n").toString(
        "base64",
      ),
      "tests/q1.test.js": Buffer.from('test("q1", () => {});\n').toString("base64"),
    };
    const definition = JSON.stringify({
      runner: "node-test",
      problems,
      skills: { assesses: [] },
    });
    const currentBundleFiles = { ...files, ...currentFiles };
    const bundle = (hash: string, bundleFiles: Record<string, string>) =>
      JSON.stringify({ manifest, contentHash: hash, files: bundleFiles });
    const currentHashes = await problemFingerprints(manifest, currentBundleFiles);
    await db.batch([
      db.insert(tenants).values({ id: "ses", name: "テスト" }),
      db.insert(stages).values({
        id: "stage",
        slug: "dev-env-basics",
        title: "使い方",
        format: 2,
        status: "published",
      }),
      db.insert(sections).values({ id: "unit", stageId: "stage", title: "計算", order: 0 }),
      db.insert(tasks).values({
        id: TASK,
        sectionId: "unit",
        title: "計算",
        kind: "basic",
        pattern: "calc",
        skills: { uses: [], assesses: [] },
        estimatedMinutes: 10,
        order: 0,
        contentHash: CURRENT,
        definition,
        bundle: bundle(CURRENT, currentBundleFiles),
      }),
      db.insert(taskRevisions).values([
        {
          taskId: TASK,
          contentHash: CURRENT,
          definition,
          bundle: bundle(CURRENT, currentBundleFiles),
          problemHashes: encodeProblemHashes(currentHashes),
        },
        {
          taskId: TASK,
          contentHash: OLD,
          definition: retired ? JSON.stringify(retiredDefinition) : definition,
          bundle:
            retired === "bundle"
              ? JSON.stringify({
                  manifest: { ...manifest, runner: retiredDefinition.runner },
                  contentHash: OLD,
                  files: {
                    "src/q1.cs": btoa("public static int Add(int a, int b) => 0;"),
                    "tests/q1.test.cs": btoa("// Add test"),
                  },
                })
              : retired
                ? "{}"
                : bundle(OLD, { ...files, ...oldFiles }),
          problemHashes: stored,
        },
      ]),
    ]);
    return { db, manifest, files, currentHashes };
  }

  async function stored(db: ReturnType<typeof getDb>) {
    const rows = await db.select().from(taskRevisions);
    return rows.find((row) => row.contentHash === OLD)?.problemHashes;
  }

  it.each([
    ["bundle", null],
    ["bundle", encodeProblemHashes({ q1: KEPT })],
    ["definition-only", encodeProblemHashes({ q1: KEPT })],
  ] as const)(
    "退役した runner の保存版は指紋を照合せず、記録も変更しない (%s, %s)",
    async (retired, before) => {
      const { db, currentHashes } = await seed(before, { retired });
      const rows = [
        {
          problemId: "q1",
          contentHash: OLD,
          source: "tests" as const,
          path: "src/q1.cs",
          code: "public static int Add(int a, int b) => a + b;",
        },
      ];
      const cache = await loadProblemRevisionHashes(db, [
        { taskId: TASK, currentHash: CURRENT, rows },
      ]);
      expect(cache.get(TASK)?.get(CURRENT)?.hashes).toEqual(currentHashes);
      expect(cache.get(TASK)?.get(OLD)).toBeUndefined();
      expect(countableProblemResults(rows, CURRENT, false, cache.get(TASK))).toEqual([]);
      expect(await stored(db)).toBe(before);
    },
  );

  it("合格を引き継いだ後は移行先と比較し、問題の中身が変われば再度の合格が必要になる", async () => {
    const { db } = await seed(null);
    const credit = {
      problemId: "q1",
      source: "tests" as const,
      contentHash: "before",
      creditHash: OLD,
      path: "src/old.js",
      code: "",
    };
    const cache = await loadProblemRevisionHashes(db, [
      { taskId: TASK, currentHash: CURRENT, rows: [credit] },
    ]);
    const revisions = cache.get(TASK);
    expect(revisions?.has("before")).toBe(false);
    expect(revisions?.has(OLD)).toBe(true);
    expect(countableProblemResults([credit], CURRENT, false, revisions)).toEqual([credit]);
    const changed = new Map(revisions);
    changed.set(CURRENT, { hashes: { q1: KEPT }, files: new Set(), owners: new Map() });
    expect(countableProblemResults([credit], CURRENT, false, changed)).toEqual([]);
    expect(
      countableProblemResults([{ ...credit, styleStatus: "fix" as const }], OLD, false),
    ).toEqual([]);
  });

  it("不正な項目だけの版 3 は配布一式から計算し直して書き戻す", async () => {
    const { db, manifest, files } = await seed(
      JSON.stringify({ version: 3, hashes: { q1: "broken" } }),
    );
    const before = await stored(db);
    const cache = await loadProblemRevisionHashes(db, [
      { taskId: TASK, currentHash: CURRENT, rows: [{ contentHash: OLD }] },
    ]);
    const expected = await problemFingerprints(manifest, files);
    expect(cache.get(TASK)?.get(OLD)?.hashes).toEqual(expected);
    expect(JSON.parse((await stored(db)) ?? "null")).toEqual({ version: 3, hashes: expected });
    expect(await stored(db)).not.toBe(before);
  });

  it("有効と不正が混ざった版 3 も計算し直して書き戻す", async () => {
    const { db, manifest, files } = await seed(
      JSON.stringify({ version: 3, hashes: { q1: "broken", q2: KEPT } }),
    );
    const cache = await loadProblemRevisionHashes(db, [
      { taskId: TASK, currentHash: CURRENT, rows: [{ contentHash: OLD }] },
    ]);
    const expected = await problemFingerprints(manifest, files);
    expect(cache.get(TASK)?.get(OLD)?.hashes).toEqual(expected);
    expect(JSON.parse((await stored(db)) ?? "null")).toEqual({ version: 3, hashes: expected });
  });

  it("道具だけが変わった課題では版 2 の指紋を更新し、前の提出を数える", async () => {
    const { db, currentHashes } = await seed(JSON.stringify({ version: 2, hashes: { q1: KEPT } }), {
      oldFiles: {
        "package.json": btoa('{"devDependencies":{"eslint":"9.0.0","vitest":"4.0.0"}}'),
        "package-lock.json": btoa("old lockfile"),
        "eslint.config.js": btoa("old config"),
      },
      currentFiles: {
        "package.json": btoa('{"devDependencies":{"oxlint":"1.0.0","vitest":"4.0.0"}}'),
        "package-lock.json": btoa("new lockfile"),
        ".oxlintrc.json": btoa("new config"),
      },
    });
    const rows = [
      {
        problemId: "q1",
        contentHash: OLD,
        source: "tests" as const,
        path: "src/q1.js",
        code: "export const value = 1;",
      },
    ];
    const cache = await loadProblemRevisionHashes(db, [
      { taskId: TASK, currentHash: CURRENT, rows },
    ]);
    expect(countableProblemResults(rows, CURRENT, false, cache.get(TASK))).toEqual(rows);
    expect(JSON.parse((await stored(db)) ?? "null")).toEqual({
      version: 3,
      hashes: currentHashes,
    });
  });

  it("フォルダー雛形のコメントだけが変わっても前の提出を数える", async () => {
    const path = "src/q1/main.js";
    const { db, currentHashes } = await seed(null, {
      folder: true,
      currentFiles: { [path]: btoa("// note\n\nexport const value = 0;\n") },
    });
    const rows = [
      {
        problemId: "q1",
        contentHash: OLD,
        source: "tests" as const,
        files: [{ path, content: btoa("export const value = 1;\n") }],
      },
    ];
    const cache = await loadProblemRevisionHashes(db, [
      { taskId: TASK, currentHash: CURRENT, rows },
    ]);
    expect(countableProblemResults(rows, CURRENT, false, cache.get(TASK))).toEqual(rows);
    expect(await stored(db)).toBe(encodeProblemHashes(currentHashes));
  });

  it("すべて有効な版 3 はそのまま使い、書き戻さない", async () => {
    const saved = encodeProblemHashes({ q1: KEPT });
    const { db } = await seed(saved);
    const seen: { definition: string | null; bundle: string | null; content_hash: string }[] = [];
    const prepare = database.binding.prepare.bind(database.binding);
    database.binding.prepare = ((sql: string) => {
      const statement = prepare(sql);
      const bind = statement.bind.bind(statement);
      statement.bind = (...params: unknown[]) => {
        const bound = bind(...params);
        if (sql.includes("join task_revisions")) {
          const all = bound.all.bind(bound);
          bound.all = (async () => {
            const result = await all();
            seen.push(...(result.results as typeof seen));
            return result;
          }) as typeof bound.all;
        }
        return bound;
      };
      return statement;
    }) as typeof database.binding.prepare;
    const cache = await loadProblemRevisionHashes(db, [
      { taskId: TASK, currentHash: CURRENT, rows: [{ contentHash: OLD }] },
    ]);
    expect(cache.get(TASK)?.get(OLD)?.hashes).toEqual({ q1: KEPT });
    expect(await stored(db)).toBe(saved);
    expect(seen.find((row) => row.content_hash === OLD)).toMatchObject({
      definition: null,
      bundle: null,
    });
  });
});
