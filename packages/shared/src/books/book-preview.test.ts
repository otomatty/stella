import { expect, it } from "vitest";
import rawBook from "../../../../.claude/skills/stella-book/references/sample/book.json";
import rawChapter from "../../../../.claude/skills/stella-book/references/sample/chapters/ch01.json";
import { parseBookPackage } from "./book-package";
import { renderBookPreview } from "./book-preview";

it("書誌情報、要点、正解、解説とページを出す", () => {
  const parsed = parseBookPackage({
    ...rawBook,
    isbn: "9784000000000",
    chapters: [rawChapter],
  });
  if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
  const preview = renderBookPreview(parsed.value);
  expect(preview).toMatch(/^# 紅茶のいれ方入門 \(見本\)/);
  expect(preview).toContain("- 著者 見本 太郎\n- 版 初版\n- ISBN 9784000000000");
  expect(preview).toContain("## 第1章 おいしくいれる 3 つの条件 (p.1-18)");
  expect(preview).toContain(`### 要点\n\n- ${rawChapter.keyPoints[0]}`);
  expect(preview).toContain("#### 問 1 (ch01-q01 / 1 つ選ぶ)");
  expect(preview).toContain(rawChapter.questions[0].prompt);
  expect(preview).toContain("- ✅ 湯の温度が十分に高かったか\n- 茶葉の量が多すぎなかったか");
  expect(preview).toContain(`**解説**\n\n${rawChapter.questions[0].explanation}`);
  expect(preview).toContain("**ページ** p.6");
  expect(preview).toContain("#### 問 3 (ch01-q03 / すべて選ぶ)");
  expect(preview).toContain("- ✅ 茶葉をスプーンで量る\n- ✅ 蒸らす時間を計る");
});

it("要約の見出しの階層を下げ、コードブロックの中の行を保つ", () => {
  const summary =
    "# 主題\n\n## 詳細\n\n別の主題\n=====\n\n別の詳細\n-----\n\n```md\n# この行はコード\n```";
  const parsed = parseBookPackage({ ...rawBook, chapters: [{ ...rawChapter, summary }] });
  if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
  const preview = renderBookPreview(parsed.value);
  expect(preview).toContain("### 要約\n\n#### 主題\n\n##### 詳細");
  expect(preview).toContain("#### 別の主題\n\n##### 別の詳細");
  expect(preview).toContain("```md\n# この行はコード\n```\n\n### 問題");
});

it("要約の最も浅い見出しを第 4 階層に置き、第 6 階層までに収める", () => {
  const summary = "## 主題\n\n### 詳細\n\n###### 補足\n\n```md\n# 見出しの書き方\n```";
  const parsed = parseBookPackage({ ...rawBook, chapters: [{ ...rawChapter, summary }] });
  if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
  expect(renderBookPreview(parsed.value)).toContain(
    "### 要約\n\n#### 主題\n\n##### 詳細\n\n###### 補足\n\n```md\n# 見出しの書き方\n```",
  );
});

it("問題文と解説の閉じていないフェンスを閉じ、後ろの項目をコードにしない", () => {
  const question = {
    ...rawChapter.questions[0],
    prompt: "次のコードの結果は。\n\n````js\nconsole.log(1);",
    explanation: "~~~\n解説の途中",
  };
  const parsed = parseBookPackage({
    ...rawBook,
    chapters: [{ ...rawChapter, questions: [question, ...rawChapter.questions.slice(1)] }],
  });
  if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
  const preview = renderBookPreview(parsed.value);
  expect(preview).toContain("````js\nconsole.log(1);\n````\n\n- ");
  expect(preview).toContain("**解説**\n\n~~~\n解説の途中\n~~~\n\n**ページ**");
});
