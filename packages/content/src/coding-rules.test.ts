import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import {
  assertTaskRules,
  type CodingRule,
  parseCodingRules,
  readCodingRules,
  listCodingRuleScopes,
} from "./coding-rules.js";

const content = join(dirname(fileURLToPath(import.meta.url)), "..");
const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

const rule = (id: string, introducedIn: string) =>
  `## ${id} 名前\n\n- 規則: ${id} の確かめられる文。\n- 対象: すべて\n- 導入: ${introducedIn}\n`;

function fixture(common: string, stage = "") {
  const root = mkdtempSync(join(tmpdir(), "stella-rules-"));
  roots.push(root);
  mkdirSync(join(root, "stages"));
  cpSync(join(content, "src/__fixtures__/format2-sample"), join(root, "stages/dev-env-basics"), {
    recursive: true,
  });
  mkdirSync(join(root, "stages/javascript-basics"));
  writeFileSync(
    join(root, "stages/javascript-basics/stage.json"),
    JSON.stringify({ title: "JS", prerequisites: ["dev-env-basics"] }),
  );
  for (const name of ["skills.json", "patterns.json", "environments", "sources"])
    cpSync(join(content, name), join(root, name), { recursive: true });
  writeFileSync(join(root, "coding-rules.md"), `# 共通\n\n説明\n\n${common}`);
  writeFileSync(join(root, "stages/dev-env-basics/coding-rules.md"), stage);
  return root;
}
describe("コーディング規則の正本", () => {
  it("リポジトリの共通の規則とステージの規則を読み、ID と内容ハッシュを付ける", () => {
    const rules = readCodingRules(content);
    expect(rules.length).toBeGreaterThan(5);
    expect(rules.filter((r) => r.scope === "common").every((r) => r.id.startsWith("CR-"))).toBe(
      true,
    );
    expect(rules.find((r) => r.id === "DEV-HTML-01")).toMatchObject({ scope: "dev-env-basics" });
    for (const r of rules) {
      expect(r.contentHash).toMatch(/^[a-f0-9]{64}$/);
      expect(r.statement.length).toBeGreaterThan(10);
    }
  });
  it("position は規則の文書 (scope) の中で 0 始まりの連番 (= 一意) になる", () => {
    // API は規則を (position, id) の順に並べて版のハッシュを作る。scope の中で position が
    // 一意なら第 2 キーは並びを変えず、提出時に記録した版 (`rule_set_hash`) も変わらない。
    const byScope = new Map<string, number[]>();
    for (const r of readCodingRules(content))
      byScope.set(r.scope, [...(byScope.get(r.scope) ?? []), r.position]);
    for (const positions of byScope.values()) expect(positions).toEqual(positions.map((_, i) => i));
  });
  it("本文を変えると内容ハッシュが変わり、説明の段落は規則に含めない", () => {
    const [a] = parseCodingRules(`前書き\n\n${rule("CR-A-01", "dev-env-basics")}`, "common", "x");
    const [b] = parseCodingRules(
      rule("CR-A-01", "dev-env-basics").replace("文。", "文!"),
      "common",
      "x",
    );
    expect(a?.contentHash).not.toBe(b?.contentHash);
  });
  it.each([
    ["## cr-a-01 小文字\n", "見出し"],
    ["## CR-A-01 欠け\n\n- 規則: 文\n- 対象: すべて\n", "導入"],
    [`${rule("CR-A-01", "x")}\n本文の段落\n`, "箇条書き"],
    ["## CR-A-01 重複\n\n- 規則: 文\n- 規則: 文\n- 対象: a\n- 導入: b\n", "重複"],
  ])("書式の誤りを場所付きで止める (%#)", (markdown, message) => {
    expect(() => parseCodingRules(markdown, "common", "coding-rules.md")).toThrow(message);
  });
  it("ID の重複・接頭辞・存在しない導入先を止める", () => {
    expect(() =>
      readCodingRules(
        fixture(rule("CR-A-01", "dev-env-basics") + rule("CR-A-01", "dev-env-basics")),
      ),
    ).toThrow("重複");
    expect(() => readCodingRules(fixture(rule("DEV-A-01", "dev-env-basics")))).toThrow("CR-");
    expect(() => readCodingRules(fixture("", rule("CR-A-01", "dev-env-basics")))).toThrow("CR-");
    expect(() => readCodingRules(fixture(rule("CR-A-01", "missing-stage")))).toThrow("導入");
    expect(() => readCodingRules(fixture(rule("CR-A-01", "dev-env-basics/m9-none")))).toThrow(
      "単元",
    );
    expect(() => readCodingRules(fixture("", rule("DEV-A-01", "javascript-basics")))).toThrow(
      "そのステージ",
    );
  });
  it("入れ替える範囲は modules の無いステージも含む", () => {
    const root = fixture("", "");
    mkdirSync(join(root, "stages/pending-only"));
    expect(listCodingRuleScopes(root)).toEqual([
      "common",
      "dev-env-basics",
      "javascript-basics",
      "pending-only",
    ]);
  });
});

describe("課題が指す規則", () => {
  const rules: CodingRule[] = [
    ...parseCodingRules(
      rule("CR-EARLY-01", "dev-env-basics/m1-b") + rule("CR-JS-01", "javascript-basics"),
      "common",
      "x",
    ),
    ...parseCodingRules(rule("REACT-A-01", "react-basics"), "react-basics", "y"),
  ];
  const prerequisites: Record<string, string[]> = {
    "javascript-basics": ["dev-env-basics"],
    "react-basics": ["javascript-basics"],
  };
  const check =
    (stageId: string, unitId: string, refs: { id: string; required: boolean }[]) => () =>
      assertTaskRules(
        { id: "t", stageId, unitId, rules: refs },
        rules,
        (s) => prerequisites[s] ?? [],
      );
  it("前提のステージで導入した規則と、同じステージの前の単元で導入した規則を必須にできる", () => {
    expect(check("react-basics", "m0", [{ id: "CR-JS-01", required: true }])).not.toThrow();
    expect(check("dev-env-basics", "m2-c", [{ id: "CR-EARLY-01", required: true }])).not.toThrow();
    expect(check("dev-env-basics", "m1-b", [{ id: "CR-EARLY-01", required: true }])).not.toThrow();
  });
  it("未習の規則は必須にせず、任意でだけ指せる", () => {
    expect(check("dev-env-basics", "m0-a", [{ id: "CR-EARLY-01", required: true }])).toThrow(
      "未習",
    );
    expect(check("dev-env-basics", "m0-a", [{ id: "CR-JS-01", required: true }])).toThrow("未習");
    expect(check("dev-env-basics", "m0-a", [{ id: "CR-JS-01", required: false }])).not.toThrow();
  });
  it("未知の規則と、別のステージの追加規則は指せない", () => {
    expect(check("react-basics", "m0", [{ id: "CR-NONE-01", required: false }])).toThrow("未知");
    expect(check("javascript-basics", "m0", [{ id: "REACT-A-01", required: false }])).toThrow(
      "別のステージ",
    );
  });
});
