import { describe, expect, it } from "vitest";
import {
  parseKnowledge,
  parseKnowledgeQuestions,
  readKnowledgeMetadata,
} from "./parse-knowledge.js";

const question = (kind: string, answer: string, options = "- A. 正しい\n- B. 誤り") =>
  `## 知識問題\n\n### Q1. 保存しますか？\n<!-- kind: ${kind}; skills: preview-changes -->\n${options}\n<details>\n<summary>解答</summary>\n\n**${answer}** — 保存してから表示を確認します。\n\n</details>`;
describe("knowledge.md", () => {
  it("単一選択・複数選択・正誤とスキルを読み込む", () => {
    expect(parseKnowledge(question("single", "A"))[0]).toMatchObject({
      kind: "single",
      skills: ["preview-changes"],
    });
    expect(
      parseKnowledge(question("multiple", "A, B"))[0].options.filter((o) => o.isCorrect),
    ).toHaveLength(2);
    expect(parseKnowledge(question("boolean", "B"))[0]).toMatchObject({ kind: "boolean" });
  });
  it("topic が無いときは従来どおりスキルだけを返す", () => {
    expect(parseKnowledge(question("single", "A"))[0]).not.toHaveProperty("topics");
    expect(parseKnowledge(question("single", "A"))[0]).not.toHaveProperty("review");
  });
  it.each([
    ["review: no", false, undefined],
    ["review: yes", true, undefined],
    ["topic: t2-rename; review: no", false, ["t2-rename"]],
    ["review: yes; topic: t2-rename", true, ["t2-rename"]],
  ])("注記 %s から復習対象を読み込む", (annotation, review, topics) => {
    const source = question("single", "A").replace(" -->", `; ${annotation} -->`);
    const parsed = parseKnowledge(source)[0];
    expect(parsed).toMatchObject({ review, body: "" });
    expect(parsed.topics).toEqual(topics);
  });
  it.each([
    ["D2.4", ["D2.4"]],
    ["D2.4, D5.3", ["D2.4", "D5.3"]],
  ])("exam: %s を配信用の設問と分けて読む", (annotation, exam) => {
    const source = question("single", "A")
      .replace(" -->", "; topic: t2-rename; review: no -->")
      .replace("Q1.", "Q7.");
    const tagged = source.replace("; review", `; exam: ${annotation}; review`);
    expect(parseKnowledgeQuestions(tagged)[0]).toMatchObject({
      question: "Q7",
      letters: ["A", "B"],
      exam,
    });
    expect(parseKnowledgeQuestions(source)[0].exam).toBeUndefined();
    expect(parseKnowledge(tagged)).toEqual(parseKnowledge(source));
  });
  it.each(["", "D2.4,", "D2.4, D2.4", "D0.1", "D9.1", "D2.0", "D2.10", "d2.4", "D2.4; exam: D5.3"])(
    "不正な exam: %j を拒否する",
    (annotation) => {
      const source = question("single", "A").replace(" -->", `; exam: ${annotation} -->`);
      expect(() => parseKnowledge(source)).toThrow("Q1 の exam");
    },
  );
  it.each([
    ["review: true", "review は yes / no"],
    ["review:", "review は yes / no"],
    ["review: no; review: yes", "review が重複"],
    ["topic: t1; review: yes; topic: t2", "topic が重複"],
    ["unknown: yes", "注記を確認"],
  ])("不正な注記 %s を拒否する", (annotation, message) => {
    const source = question("single", "A").replace(" -->", `; ${annotation} -->`);
    expect(() => parseKnowledge(source)).toThrow(message);
  });
  it.each([
    ["t2-rename", ["t2-rename"]],
    ["t1-new-file, t2-rename", ["t1-new-file", "t2-rename"]],
  ])("topic %s をスキルと分けて読み込む", (annotation, topics) => {
    const source = question("single", "A").replace(
      "preview-changes -->",
      `preview-changes, file-save-reopen; topic: ${annotation} -->`,
    );
    expect(parseKnowledge(source)[0]).toMatchObject({
      skills: ["preview-changes", "file-save-reopen"],
      topics,
      body: "",
    });
  });
  it.each(["", "t1-new-file,", "t2-rename, t2-rename"])("不正な topic %j を拒否する", (topics) => {
    const source = question("single", "A").replace(
      "preview-changes -->",
      `preview-changes; topic: ${topics} -->`,
    );
    expect(() => parseKnowledge(source)).toThrow("Q1 の topic");
  });
  it("見出しと選択肢の間のコードを本文として読み込み、種別のコメントは除く", () => {
    const code = ["```ts", "const total = 1200 + 500;", "```"].join("\n");
    const source = question("single", "A").replace("- A.", `\n${code}\n\n- A.`);
    expect(parseKnowledge(source)[0]).toMatchObject({ prompt: "保存しますか？", body: code });
  });
  it("本文のない設問は空文字にする", () => {
    expect(parseKnowledge(question("single", "A"))[0].body).toBe("");
  });
  it("本文・選択肢・解説のコードにある details タグを解答の区切りにしない", () => {
    const code = ["```ts", 'const html = "<details>";', "```"].join("\n");
    const label = "`<details>` 要素";
    const explanation = "`</details>` で要素を閉じます。";
    const source = question("single", "A", `${code}\n\n- A. ${label}\n- B. その他`).replace(
      "保存してから表示を確認します。",
      explanation,
    );
    expect(parseKnowledge(source)[0]).toMatchObject({
      body: code,
      explanation,
      options: [
        { label, isCorrect: true },
        { label: "その他", isCorrect: false },
      ],
    });
  });
  it("選択肢より前の解答を拒否する", () => {
    const source = question("single", "A").replace("- A.", "<details open>\n- A.");
    expect(() => parseKnowledge(source)).toThrow(/Q1 の選択肢は <details> より前/);
  });
  it("本文の HTML コードブロックにある details を本文に残す", () => {
    const code = ["```html", "<details>", "<summary>補足</summary>", "</details>", "```"].join(
      "\n",
    );
    const source = question("single", "A").replace("- A.", `${code}\n\n- A.`);
    expect(parseKnowledge(source)[0]).toMatchObject({
      body: code,
      explanation: "保存してから表示を確認します。",
      options: [
        { label: "正しい", isCorrect: true },
        { label: "誤り", isCorrect: false },
      ],
    });
  });
  it("解説の HTML コードブロックにある終了タグで解説を切らない", () => {
    const explanation = [
      "閉じ方は次のとおりです。",
      "",
      "```html",
      "</details>",
      "```",
      "",
      "以上です。",
    ].join("\n");
    const source = question("single", "A").replace("保存してから表示を確認します。", explanation);
    expect(parseKnowledge(source)[0].explanation).toBe(explanation);
  });
  it("本文のコードブロックにある選択肢の例を数えない", () => {
    const code = ["```md", "- A. x", "```"].join("\n");
    const source = question("single", "A").replace("- A.", `${code}\n\n- A.`);
    expect(parseKnowledge(source)[0]).toMatchObject({
      body: code,
      options: [
        { label: "正しい", isCorrect: true },
        { label: "誤り", isCorrect: false },
      ],
    });
  });
  it("チルダのフェンスは同じ文字で十分な長さの行まで続く", () => {
    const code = [
      "説明",
      "",
      "   ~~~~html",
      "````",
      "~~~",
      "~~~~~html",
      "<details>",
      "- A. x",
      "</details>",
      "  ~~~~~",
    ].join("\n");
    const source = question("single", "A").replace("- A.", `${code}\n\n- A.`);
    expect(parseKnowledge(source)[0]).toMatchObject({
      body: code,
      explanation: "保存してから表示を確認します。",
      options: [
        { label: "正しい", isCorrect: true },
        { label: "誤り", isCorrect: false },
      ],
    });
  });
  it("選択肢の間にある文やコードフェンスを拒否する", () => {
    for (const gap of ["補足", "```md\n補足\n```"]) {
      const source = question("single", "A", `- A. 正しい\n\n${gap}\n\n- B. 誤り`);
      expect(() => parseKnowledge(source)).toThrow(
        "knowledge.md: Q1 の選択肢の間に文を書かないでください",
      );
    }
  });
  it("選択肢と解答の間の文を拒否する", () => {
    const source = question("single", "A").replace("<details>", "補足の文\n\n<details>");
    expect(() => parseKnowledge(source)).toThrow(/Q1 の選択肢と <details> の間/);
  });
  it("途中の解答と次の設問の間の文を拒否する", () => {
    const next = question("single", "B").replace("Q1.", "Q2.").slice("## 知識問題\n\n".length);
    const source = `${question("single", "A")}\n\n補足の文\n\n${next}`;
    expect(() => parseKnowledge(source)).toThrow(/Q1 の解答と次の設問の間/);
  });
  it("最後の解答のあとに参考情報を書ける", () => {
    const source = question("single", "A");
    expect(parseKnowledge(`${source}\n\n参考: [資料](https://example.com)\n`)).toEqual(
      parseKnowledge(source),
    );
  });
  it.each([
    question("single", "A, B"),
    question("multiple", "C"),
    question("single", "A").replace("preview-changes", ""),
    question("boolean", "A", "- A. はい\n- B. いいえ"),
    question("single", "A").replace("**A**", "**A, A**"),
  ])("不正な種別・選択肢・正解・スキルは投入しない", (source) => {
    expect(() => parseKnowledge(source)).toThrow();
  });
});
describe("knowledge.md の表示", () => {
  it.each(["0", "-5", "1.5", "120分", "9007199254740992"])(
    "無効な所要時間 %s は拒否する",
    (minutes) => {
      expect(() => readKnowledgeMetadata(`---\ndurationMinutes: ${minutes}\n---\n本文`)).toThrow(
        "durationMinutes",
      );
    },
  );
  it("空の題は拒否する", () => {
    expect(() => readKnowledgeMetadata('---\ntitle: ""\n---\n本文')).toThrow("title");
  });
});
