import { beforeAll, describe, expect, it } from "vitest";
import { sqlTestIssues } from "../../../shared/scripts/sql-test-evidence.js";
import {
  prepareSqlParser,
  sharedSqlSkills,
  sqlEvidence,
  sqlStarterWhitespaceIssues,
} from "./sql-evidence.js";
import { sqlAssessmentIssues, sqlReviewIssues } from "./sql-progression.js";

beforeAll(async () => {
  await prepareSqlParser();
});

describe("SQL実践の復習", () => {
  it("SQLの区切りにある特殊な空白を指摘し、問題名、文字列、引用した列名を保つ", () => {
    const valid =
      "-- 問1　氏名\r\nSELECT \"氏　名\", $$姓　名$$, '東京　駅' /* 値　例 */ FROM contacts;";
    expect(sqlStarterWhitespaceIssues(valid)).toEqual([]);
    const issues = sqlStarterWhitespaceIssues(
      valid.replace("SELECT ", "SELECT\u3000").replace("FROM ", "FROM\u00a0"),
    );
    expect(issues).toHaveLength(2);
    expect(issues[0]).toContain("2行7列に全角スペース (U+3000)");
    expect(issues[1]).toContain("特殊な空白 (U+00A0)");
    expect(sqlStarterWhitespaceIssues("SELECT\u200b id FROM orders;")[0]).toContain("U+200B");
  });

  it("コメント・文字列・列の別名では操作を使ったと認めない", () => {
    const fake = sqlEvidence(
      "SELECT 'JOIN' AS count FROM x WHERE a = 1 /* GROUP BY */; -- ORDER BY a",
    );
    expect([...fake.skills].sort()).toEqual(["SELECT", "WHERE"]);
    expect(sqlEvidence(" -- 説明だけ\n").shape).toBe("");
    expect(sqlEvidence("SELECT a FROM b;").shape).toBe(
      sqlEvidence("/*注*/ select a FROM b ;").shape,
    );
    expect(sqlEvidence("SELECT a FROM b;").shape).not.toBe(sqlEvidence("SELECT a FROM c;").shape);
    expect([...sqlEvidence("SELECT a, b FROM x EXCEPT ALL SELECT a, b FROM y").skills]).toEqual(
      expect.arrayContaining(["複数列", "SELECT", "集合演算", "EXCEPT"]),
    );
  });

  it("前の問題の操作・更新する表の照合を確認し、別の複雑な検索との共通点が SELECT だけなら止める", () => {
    const count = sqlEvidence("SELECT id, COUNT(DISTINCT code) FROM users GROUP BY id;");
    const sort = sqlEvidence("SELECT title FROM books ORDER BY price DESC LIMIT 2;");
    const present = sqlEvidence(
      "SELECT u.id, COUNT(t.id) FROM users u LEFT JOIN trials t ON t.id = u.id GROUP BY u.id;",
    );
    expect([...present.skills]).toEqual(
      expect.arrayContaining(["JOIN", "LEFT JOIN", "COUNT", "GROUP BY"]),
    );
    expect(sharedSqlSkills(present, count)).toEqual(expect.arrayContaining(["COUNT", "GROUP BY"]));
    expect(sharedSqlSkills(sort, count)).toEqual([]);
    const table = sqlEvidence("SELECT code FROM drafts ORDER BY code;");
    expect(
      sharedSqlSkills(sqlEvidence("INSERT INTO drafts (code) VALUES ('007');"), table),
    ).toEqual(["列 code"]);
    const key = "sql-aggregate:problem-u01-count-count-q02";
    const history = new Map([[key, count]]);
    const item = { taskId: "task", problemId: "q02", targets: [key], evidence: present };
    expect(sqlReviewIssues(history, item)).toEqual([]);
    expect(sqlReviewIssues(history, { ...item, targets: [] })).toHaveLength(1);
    expect(sqlReviewIssues(history, { ...item, targets: ["先の問題"] })[0]).toContain("先に学んだ");
    expect(sqlReviewIssues(history, { ...item, evidence: sort })[0]).toContain("共通する操作");
    expect(sqlReviewIssues(history, { ...item, evidence: count })).toEqual([]);
    expect(sqlReviewIssues(history, { ...item, evidence: count, assessment: true })[0]).toContain(
      "前の問題と同じ",
    );
  });

  it("最初の単元を除き、確認の2問で今の練習と前の単元の両方を使う", () => {
    const current = new Set(["q01", "q02"]);
    const pair = [["q01"], ["q02"]];
    expect(sqlAssessmentIssues(current, pair, false)).toEqual([]);
    expect(sqlAssessmentIssues(current, pair, true)[0]).toContain("前の単元");
    expect(sqlAssessmentIssues(current, [["q01"], ["前の問"]], true)[0]).toContain("それぞれ");
    expect(sqlAssessmentIssues(current, [["q01"], ["q02", "前の問"]], true)).toEqual([]);
  });

  it("表作成・移行・分析の解答を、最初の一文に限らず調べる", () => {
    const { skills } = sqlEvidence(
      "BEGIN; CREATE TABLE log (id integer PRIMARY KEY); INSERT INTO log SELECT id FROM events; COMMIT; SELECT id,LAG(id) OVER (ORDER BY id) FROM log;",
    );
    expect([...skills]).toEqual(
      expect.arrayContaining([
        "トランザクション",
        "CREATE TABLE",
        "INSERT",
        "SELECT",
        "LAG",
        "OVER",
      ]),
    );
    expect(
      sqlEvidence("UPDATE items SET n=n+1 WHERE id=2 RETURNING n").skills.has("RETURNING"),
    ).toBe(true);
  });
});

describe("SQLのテストの中身", () => {
  const data = { orders: { example: "1", other: "2", empty: "0" } };
  function tests(keys: string[], target = "q01") {
    return `checkSql("${target}", ${JSON.stringify({ tables: ["orders"], cases: keys.map((key) => ({ key, result: { rows: [], names: ["n"] } })) })})`;
  }
  it("例・別データ・空表の欠落、対象違い、同じ入力を検出する", () => {
    const spec = tests(["example", "other", "empty"]);
    expect(sqlTestIssues(spec, "q01", data)).toEqual([]);
    expect(sqlTestIssues(spec, "q02", data)).toHaveLength(1);
    expect(sqlTestIssues(`// ${spec}`, "q01", data)).toHaveLength(1);
    expect(sqlTestIssues(tests(["example", "other", "other"]), "q01", data)).toHaveLength(1);
    expect(sqlTestIssues(spec, "q01", { orders: { ...data.orders, other: "1" } })).toHaveLength(1);
    expect(sqlTestIssues(spec, "q01", { orders: { ...data.orders, empty: " 1 " } })).toEqual([
      "example と empty の入力が同じです",
    ]);
    expect(
      sqlTestIssues(tests(["example", "other", "empty", "extra"]), "q01", {
        orders: { ...data.orders, extra: "2" },
      }),
    ).toEqual(["other と extra の入力が同じです"]);
    expect(sqlTestIssues(spec, "q01", {}).join()).toContain("入力データ");
    expect(sqlTestIssues(spec.replace('"rows":[]', '"miss":[]'), "q01", data).join()).toContain(
      "出力",
    );
  });
  it("表を組み合わせる問題では、片方の表だけが同じでもよい", () => {
    const spec = tests(["example", "other", "empty"]).replace(
      '["orders"]',
      '["customers","orders"]',
    );
    expect(
      sqlTestIssues(spec, "q01", {
        ...data,
        customers: { example: "a", other: "a", empty: "a" },
      }),
    ).toEqual([]);
  });
  it("空のDBから始める問題では作成後に試すSQLの重複を検出する", () => {
    const spec = (qty: number) =>
      `checkSql("q01", ${JSON.stringify({
        tables: [],
        change: {},
        cases: ["example", "other"].map((key, i) => ({
          key,
          checks: {
            outputs: [[]],
            observations: [
              { sql: "SELECT * FROM packs", result: { rows: [], names: ["qty"] } },
              { sql: `INSERT INTO packs VALUES (${i ? qty : 0})`, rejects: "23514" },
            ],
          },
        })),
      })})`;
    expect(sqlTestIssues(spec(0), "q01", {}, true)).toEqual(["example と other の入力が同じです"]);
    expect(sqlTestIssues(spec(-1), "q01", {}, true)).toEqual([]);
  });
  it("SQL超入門は checkSelect の入力・出力両方を確認する", () => {
    const valid =
      "checkSelect('q01',{orders:{example:[[1]],other:[[3]]}},{example:[[1]],other:[[3]]})";
    expect(sqlTestIssues(valid, "q01", {})).toEqual([]);
    expect(sqlTestIssues(valid.replace("other:[[3]]", "other: [ [1] ]"), "q01", {})).toEqual([
      "example と other の入力が同じです",
    ]);
    expect(sqlTestIssues(valid.replace("other", "wrong"), "q01", {})).toHaveLength(1);
  });
});
