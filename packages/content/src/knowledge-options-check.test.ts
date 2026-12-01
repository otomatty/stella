import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { checkKnowledgeOptions, checkKnowledgeOptionStages } from "./knowledge-options-check.js";

const stagesRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "stages");

function knowledge(
  questions: { kind: string; options: string[]; answer: string; prompt?: string }[],
): string {
  return questions
    .map((question, index) => {
      const options = question.options
        .map((label, option) => `- ${String.fromCharCode(65 + option)}. ${label}`)
        .join("\n");
      return [
        `### Q${index + 1}. ${question.prompt ?? "どれですか？"}`,
        `<!-- kind: ${question.kind}; skills: sample -->`,
        options,
        "<details>",
        "<summary>解答</summary>",
        "",
        `**${question.answer}** — 解説です。`,
        "",
        "</details>",
      ].join("\n");
    })
    .join("\n\n");
}

const crossMessage =
  "選択肢は表示のたびに並び替わるので、他の選択肢を記号や位置 (A と B、上記など) で指さないでください。両方を選ばせたいときは kind: multiple にしてください";

describe("知識問題の選択肢", () => {
  it("他の選択肢を記号や位置で指す文をエラーにする", () => {
    const source = knowledge([
      { kind: "single", options: ["片方だけ", "もう片方", "A と B の両方"], answer: "A" },
      {
        kind: "single",
        options: ["片方だけ", "もう片方", "A と B のどちらも型のエラーにはならない"],
        answer: "A",
      },
      {
        kind: "single",
        options: ["呼び出しできる", "型が合う", "上記のいずれでもない"],
        answer: "A",
      },
    ]);
    expect(checkKnowledgeOptions(source)).toEqual([
      { file: "", question: "Q1", severity: "error", message: crossMessage },
      { file: "", question: "Q2", severity: "error", message: crossMessage },
      { file: "", question: "Q3", severity: "error", message: crossMessage },
    ]);
  });

  it("変数名、インラインコード、記号 1 つ、問題本文の「上記」はエラーにしない", () => {
    const source = knowledge([
      { kind: "single", options: ["X と Y の結果", "合計だけ", "差分だけ"], answer: "A" },
      { kind: "single", options: ["`A && B`", "合計だけ", "差分だけ"], answer: "B" },
      { kind: "single", options: ["A を返す分岐", "合計だけ", "差分だけ"], answer: "B" },
      {
        kind: "single",
        options: ["上記のコードでは型のエラーになる", "呼び出しできる", "型が合う"],
        answer: "B",
      },
    ]);
    expect(checkKnowledgeOptions(source)).toEqual([]);
  });

  it("boolean の設問は対象外", () => {
    const source = knowledge([{ kind: "boolean", options: ["正しい", "誤り"], answer: "A" }]);
    expect(checkKnowledgeOptions(source)).toEqual([]);
  });

  it("パースできない knowledge.md は飛ばす", () => {
    expect(checkKnowledgeOptions("### 見出しだけ")).toEqual([]);
  });

  it("正解だけが極端に長い単一選択を警告する", () => {
    const source = knowledge([
      {
        kind: "single",
        options: ["あ".repeat(41), "い".repeat(18), "う".repeat(10)],
        answer: "A",
      },
    ]);
    expect(checkKnowledgeOptions(source)).toEqual([
      {
        file: "",
        question: "Q1",
        severity: "warning",
        message:
          "正解の選択肢だけが長く (正解 41 文字 / 他の最長 18 文字)、長さで正解が分かります。選択肢の長さをそろえてください",
      },
    ]);
  });

  it("差が 10 文字未満、または不正解が最長なら警告しない", () => {
    const shortGap = knowledge([
      {
        kind: "single",
        options: ["あ".repeat(12), "い".repeat(7), "う".repeat(6)],
        answer: "A",
      },
    ]);
    const wrongIsLongest = knowledge([
      {
        kind: "single",
        options: ["あ".repeat(10), "い".repeat(41), "う".repeat(8)],
        answer: "A",
      },
    ]);
    expect(checkKnowledgeOptions(shortGap)).toEqual([]);
    expect(checkKnowledgeOptions(wrongIsLongest)).toEqual([]);
  });

  it("stages 全体の知識問題で、記号や位置の参照は 0 件", () => {
    const diagnostics = checkKnowledgeOptionStages(stagesRoot);
    expect(diagnostics.filter((diagnostic) => diagnostic.severity === "error")).toEqual([]);
    expect(
      diagnostics.every(
        (diagnostic) =>
          diagnostic.file.endsWith("/knowledge.md") && /^Q\d+$/.test(diagnostic.question),
      ),
    ).toBe(true);
  });
});
