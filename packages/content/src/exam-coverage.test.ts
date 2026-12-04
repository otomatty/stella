import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { EXAM_BLUEPRINT_PATH, readExamBlueprint } from "./exam-blueprint.js";
import { checkExamStyle, collectExamCoverage, formatExamReport } from "./exam-coverage.js";
import { parseKnowledgeQuestions } from "./parse-knowledge.js";

const source = [
  "### Q7. 欠陥を最も直接に直す変更はどれですか？",
  "<!-- kind: single; skills: event-handling; exam: D2.4, D5.3 -->",
  "注文通知サービスが、同じ注文について管理者に二重にメールを送っています。",
  "",
  "- A. `orderId` で送信済みの注文を記録する",
  "- B. 通知一覧の更新間隔を延ばす",
  "- C. 通知メールをダイジェスト形式に変える",
  "- D. 通知メールの件名に受信時刻を加える",
  "",
  "<details>",
  "<summary>解答</summary>",
  "",
  "**A** — 送信済みかどうかを注文単位で判定します。再配信を受けても同じ注文の通知を再送しません。",
  "",
  "- 「通知一覧の更新間隔を延ばす」: 更新処理は減りますが、メールの送信処理には影響しません。",
  "- 「ダイジェスト形式に変える」: メールの数は減りますが、同じ注文が本文で重複します。",
  "- 「件名に受信時刻」: 届いた順は分かります。重複した通知は届き続けます。",
  "",
  "D2.4 統合のレジリエンス ／ D5.3 コストの診断と最適化 ／ 復習: 2-4-5「重複の防止」",
  "</details>",
].join("\n");
const check = (markdown: string) => checkExamStyle(parseKnowledgeQuestions(markdown)[0]);

describe("試験の本番の型", () => {
  it("四択と誤答ごとの説明、復習先を受け付ける", () => {
    expect(check(source)).toEqual([]);
    expect(
      check(
        source
          .replace("復習:", "復習：")
          .replace(
            "- 「通知一覧の更新",
            "- 「orderId で送信済み」: この行は正解の補足です。\n- 「通知一覧の更新",
          ),
      ),
    ).toEqual([]);
  });
  it.each(["2 つ選んでください。", "２個を選択してください。", "二つ選びます。", "（2つ）"])(
    "複数選択の指定 %s を受け付ける",
    (instruction) => {
      expect(
        check(
          source
            .replace("kind: single", "kind: multiple")
            .replace("変更はどれですか？", instruction)
            .replace("**A**", "**A, C**"),
        ),
      ).toEqual([]);
    },
  );
  it.each([
    ["選択肢の数", source.replace(/^- D\..*\n/m, ""), "選択肢を 4 つ"],
    [
      "選択形式",
      source
        .replace("kind: single", "kind: boolean")
        .replace(/^- A\..*$/m, "- A. 正しい")
        .replace(/^- B\..*$/m, "- B. 誤り")
        .replace(/^- [CD]\..*\n/gm, ""),
      "出題形式を kind: single",
    ],
    ["選ぶ数の欠落", source.replace("kind: single", "kind: multiple"), "問題文に「1 つ"],
    [
      "選ぶ数の不一致",
      source
        .replace("kind: single", "kind: multiple")
        .replace("どれですか？", "2 つ選んでください。"),
      "問題文に「1 つ",
    ],
    [
      "正解の説明の文数",
      source.replace("再配信を受けても同じ注文の通知を再送しません。", ""),
      "正解の仕組みを 2〜3 文",
    ],
    [
      "誤答の説明なし",
      source.replace(/^- 「ダイジェスト.*\n/m, ""),
      "誤答『C. 通知メールをダイジェスト形式に変える』を説明する行がありません",
    ],
    ["誤答の説明が重複", source.replace(/^(- 「ダイジェスト.*)$/m, "$1\n$1"), "説明する行が重複"],
    [
      "一致しない引用",
      source.replace("「ダイジェスト形式に変える」", "「接続を閉じる」"),
      "本文と一致しません",
    ],
    [
      "複数に一致する引用",
      source.replace("「ダイジェスト形式に変える」", "「通知メール」"),
      "複数の誤答に当てはまります",
    ],
    ["誤答の理由なし", source.replace(/(「件名に受信時刻」:).*/, "$1"), "理由を 1〜2 文"],
    ["項目 ID の欠落", source.replace("D5.3 コスト", "D5.30 コスト"), "最後の段落に D5.3"],
    ["復習先の欠落", source.replace("2-4-5", "不明"), "復習先のトピック ID"],
    ["復習先の位置", source.replace(" ／ 復習:", "\n\n復習:"), "最後の段落に D2.4"],
  ])("%s をエラーにする", (_, markdown, message) => {
    expect(check(markdown)).toContainEqual({
      severity: "error",
      message: expect.stringContaining(message),
    });
  });

  it.each([
    "A と B",
    "選択肢（C）",
    "D の選択肢",
    "B を選びます",
    "正解は C。",
    "B は処理が遅くなります",
  ])("%s のような記号による参照を問題文と解説で拒否する", (reference) => {
    for (const markdown of [
      source.replace("欠陥を最も直接に", `${reference}。`),
      source.replace("送信済みかどうかを", `${reference}。送信済みかどうかを`),
    ]) {
      expect(check(markdown)).toContainEqual({
        severity: "error",
        message: expect.stringContaining("記号で指さず"),
      });
    }
  });
  it("答えの記号とコード内の記号を除き、注記の無い設問には検査を当てない", () => {
    const markdown = source
      .replace("注文通知サービス", "`B と D`、`` code ` 選択肢 A `` を使う")
      .replace("送信済みかどうかを", "`A と C` の送信済みかどうかを")
      .replace("- A. ", "```text\n選択肢 A\n```\n\n- A. ");
    expect(check(markdown)).toEqual([]);
    expect(check(source.replace("; exam: D2.4, D5.3", "").replace("欠陥を", "A と B を"))).toEqual(
      [],
    );
  });
});

const blueprint = readExamBlueprint(fileURLToPath(new URL("../", import.meta.url)));
const untaggedQuestion = source.replace("; exam: D2.4, D5.3", "").replace("Q7.", "Q8.");

function putQuestion(root: string, stage: string, lesson: string, markdown: string) {
  const path = join(root, stage, "modules", "m1", lesson, "knowledge.md");
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, markdown);
}

it("全区分の注記と合格を数え、未知の項目と型の違反を区別して表を出す", () => {
  const root = mkdtempSync(join(tmpdir(), "stella-exam-coverage-"));
  const put = putQuestion.bind(null, root);
  try {
    put(blueprint.stages.foundations, "l1-basics", `${source}\n\n${untaggedQuestion}`);
    put(blueprint.stages.practice, "l1-practice", source.replace("2-4-5", "不明"));
    put(blueprint.stages.mock, "l1-domain-drills", source);
    put(blueprint.stages.mock, "l1-mock-exam", source.replace("欠陥を", "選択肢 A が"));
    put(blueprint.stages.mock, "l0-exam-day", `${source}\n\n${untaggedQuestion}`);
    put(blueprint.stages.mock, "l2-extra", source.replaceAll("D2.4", "D2.9"));
    const coverage = collectExamCoverage(root, blueprint);
    expect(coverage.untagged).toEqual({ foundations: 1, practice: 0, drill: 0, mock: 0, other: 1 });
    expect(coverage.items.get("D2.4")).toEqual({
      foundations: { total: 1, examStyle: 1 },
      practice: { total: 1, examStyle: 0 },
      drill: { total: 1, examStyle: 1 },
      mock: { total: 1, examStyle: 0 },
      other: { total: 1, examStyle: 1 },
    });
    expect(coverage.items.get("D5.3")?.other.total).toBe(2);
    const questionDiagnostics = coverage.diagnostics.filter(({ question }) => question);
    expect(questionDiagnostics).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          severity: "error",
          question: "Q7",
          message: expect.stringContaining("D2.9"),
        }),
        expect.objectContaining({
          severity: "error",
          message: expect.stringContaining("記号で指さず"),
        }),
        expect.objectContaining({
          severity: "error",
          message: expect.stringContaining("トピック ID"),
        }),
      ]),
    );
    expect(questionDiagnostics).toHaveLength(3);
    const report = formatExamReport(blueprint, coverage);
    expect(report.match(/^\| D[1-8]\.\d+ /gm)).toHaveLength(24);
    expect(report).toContain(
      "| D2.4 統合のレジリエンス | D2 20% | 8 | 2 | 1 | ⚠ 1 / 3 | 1 / 1 | ⚠ 1 / 4 | 3 / 5 |",
    );
    expect(report).toContain("| トピック | 問題 | 基礎 |");
    expect(report).toContain("- その他 1 問");
    expect(report).toContain("| D2 アプリケーションと統合 | ⚠ 1 / 14 |");
    expect(report).toContain("| 合計 | ⚠ 2 / 70 |");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

describe("注記と設問数の必須条件", () => {
  const { foundations, practice, mock } = blueprint.stages;
  const targetBlueprint = {
    ...blueprint,
    targets: { practicePerItem: 1, drillPerItem: 1, mockMinPerItem: 1, mockTotal: 2 },
    domains: blueprint.domains
      .filter(({ id }) => id === "D2" || id === "D5")
      .map((domain) => ({
        ...domain,
        items: domain.items
          .filter(({ id }) => id === "D2.4" || id === "D5.3")
          .map((item) => ({ ...item, mockTarget: 1 })),
      })),
  };
  let root: string;
  const put = (stage: string, lesson: string, markdown: string) =>
    putQuestion(root, stage, lesson, markdown);
  const diagnostics = () => collectExamCoverage(root, targetBlueprint).diagnostics;

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "stella-exam-coverage-"));
    put(foundations, "l1-basics", source);
    put(practice, "l1-practice", source);
    put(mock, "l1-domain-drills", source);
    put(mock, "l1-mock-exam", source);
  });

  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it("複数の項目を持つ設問を項目ごとに数え、すべての目標を満たせば通る", () => {
    expect(diagnostics()).toEqual([]);
  });

  it("一問一答と予備演習は項目ごとの最低数を超えても通る", () => {
    const questions = `${source}

${source.replace("Q7.", "Q9.")}`;
    put(practice, "l1-practice", questions);
    put(mock, "l1-domain-drills", questions);
    expect(diagnostics()).toEqual([]);
  });

  it("注記の漏れは一問一答・予備演習・模試だけでエラーにする", () => {
    for (const [stage, lesson] of [
      [foundations, "l1-basics"],
      [practice, "l1-practice"],
      [mock, "l1-domain-drills"],
      [mock, "l1-mock-exam"],
      [mock, "l0-exam-day"],
    ]) {
      put(
        stage,
        lesson,
        `${source}

${untaggedQuestion}`,
      );
    }
    const issues = diagnostics();
    expect(issues).toEqual(
      expect.arrayContaining(
        [
          [practice, "l1-practice", "一問一答"],
          [mock, "l1-domain-drills", "予備演習"],
          [mock, "l1-mock-exam", "模試"],
        ].map(([stage, lesson, section]) => ({
          file: `stages/${stage}/modules/m1/${lesson}/knowledge.md`,
          question: "Q8",
          severity: "error",
          message: expect.stringContaining(`${section}の設問に exam:`),
        })),
      ),
    );
    expect(issues).toHaveLength(3);
  });

  it.each([
    [practice, "l1-practice", "一問一答"],
    [mock, "l1-domain-drills", "予備演習"],
  ])("%s/%s で項目ごとの最低数を下回るとエラーにする", (stage, lesson, section) => {
    put(stage, lesson, source.replace("D2.4, D5.3", "D2.4"));
    expect(diagnostics()).toEqual([
      {
        file: EXAM_BLUEPRINT_PATH,
        severity: "error",
        message: `D5.3 ${section}は設問数の目標を満たしていません (0 / 1)`,
      },
    ]);
  });

  it.each([
    ["不足", source.replace("D2.4, D5.3", "D5.3"), ["D2.4 模試 (0 / 1)", "模試の合計 (1 / 2)"]],
    [
      "超過",
      `${source}\n\n${source.replace("Q7.", "Q9.")}`,
      ["D2.4 模試 (2 / 1)", "D5.3 模試 (2 / 1)", "模試の合計 (4 / 2)"],
    ],
  ])("模試が%sすると項目ごとと合計のエラーを出す", (_, markdown, expected) => {
    put(mock, "l1-mock-exam", markdown);
    expect(diagnostics()).toEqual(
      expected.map((entry) => ({
        file: EXAM_BLUEPRINT_PATH,
        severity: "error",
        message: entry.replace(" (", "は設問数の目標を満たしていません ("),
      })),
    );
  });

  it("対応するコード問題が無い項目をエラーにする", () => {
    const missingProblem = {
      ...targetBlueprint,
      domains: targetBlueprint.domains.map((domain) => ({
        ...domain,
        items: domain.items.map((item) => (item.id === "D2.4" ? { ...item, problems: [] } : item)),
      })),
    };
    expect(collectExamCoverage(root, missingProblem).diagnostics).toEqual([
      {
        file: EXAM_BLUEPRINT_PATH,
        severity: "error",
        message: "D2.4 対応するコード問題は問題数の目標を満たしていません (0 / 1)",
      },
    ]);
  });

  it("基礎に注記つきの設問があっても本番の型を満たさなければ目標のエラーにする", () => {
    put(foundations, "l1-basics", source.replace("2-4-5", "不明"));
    const coverage = collectExamCoverage(root, targetBlueprint);
    expect(coverage.items.get("D2.4")?.foundations).toEqual({ total: 1, examStyle: 0 });
    expect(coverage.diagnostics.filter(({ file }) => file === EXAM_BLUEPRINT_PATH)).toEqual(
      ["D2.4", "D5.3"].map((id) => ({
        file: EXAM_BLUEPRINT_PATH,
        severity: "error",
        message: `${id} 基礎（本番の型）は設問数の目標を満たしていません (0 / 1)`,
      })),
    );
  });
});
