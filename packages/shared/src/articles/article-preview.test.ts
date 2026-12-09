import { expect, it } from "vitest";
import type { ArticlePackage } from "./article-package.js";
import { renderArticlePreview } from "./article-preview.js";

const article: ArticlePackage = {
  format: "stella-article",
  version: 1,
  id: "e61ad4d4-28a6-4f26-8d8e-4324bda632e8",
  title: "ファイル名で\n版を見分ける",
  summary: "ファイル名に日付と版を入れます。",
  keyPoints: ["日付は年・月・日の順", "版を番号で表す\n例は v1 と v2", "付け方をそろえる"],
  body: "### 名前の付け方\n\n`2026-12-08-meeting-v2.md` のように名付けます。",
  tags: ["ファイル操作"],
  questions: [
    {
      id: "q1",
      kind: "single",
      prompt: "v1 を修正した次の版は？",
      options: [
        { label: "v1", correct: false },
        { label: "v2", correct: true },
      ],
      explanation: "変更したら番号を 1 つ増やします。",
    },
    {
      id: "q2",
      kind: "multiple",
      prompt: "新旧を見分ける手がかりは？",
      options: [
        { label: "日付", correct: true },
        { label: "版の番号", correct: true },
        { label: "画面の幅", correct: false },
      ],
      explanation: "日付と版の番号を見ます。",
    },
    {
      id: "q3",
      kind: "single",
      prompt: "ファイル名をそろえる理由は？",
      options: [
        { label: "探しやすくする", correct: true },
        { label: "画面を広くする", correct: false },
      ],
      explanation: "同じ規則なら名前から資料を探せます。",
    },
  ],
};

it("題、要約、要点、本文とクイズの正解・解説を Markdown にする", () => {
  const preview = renderArticlePreview(article);
  expect(preview).toMatch(/^# ファイル名で 版を見分ける\n/);
  expect(preview).toContain(`## 要約\n\n${article.summary}`);
  expect(preview).toContain("## 要点\n\n- 日付は年・月・日の順\n- 版を番号で表す\n  例は v1 と v2");
  expect(preview).toContain(`## 本文\n\n${article.body}\n\n## 問題`);
  expect(preview).toContain("### 問 1 (q1 / 1 つ選ぶ)\n\nv1 を修正した次の版は？\n\n- v1\n- ✅ v2");
  expect(preview).toContain("**解説**\n\n変更したら番号を 1 つ増やします。");
  expect(preview).toContain("### 問 2 (q2 / すべて選ぶ)");
  expect(preview).toContain("- ✅ 日付\n- ✅ 版の番号\n- 画面の幅");
});

it("閉じていないコードフェンスを閉じ、後ろの項目をコードにしない", () => {
  const [first, ...rest] = article.questions;
  const preview = renderArticlePreview({
    ...article,
    body: "````js\r```\rconsole.log(1);",
    questions: [{ ...first, prompt: "~~~md\n# コードの例", explanation: "```\n解説の例" }, ...rest],
  });
  expect(preview).toContain("````js\n```\nconsole.log(1);\n````\n\n## 問題");
  expect(preview).toContain("~~~md\n# コードの例\n~~~\n\n- v1");
  expect(preview).toContain("**解説**\n\n```\n解説の例\n```\n\n### 問 2");
});

it("閉じた本文のフェンスと、正解の選択肢のコードを保つ", () => {
  const [first, ...rest] = article.questions;
  const preview = renderArticlePreview({
    ...article,
    body: "```md\n# コードの例\n````",
    questions: [
      { ...first, options: [{ label: "```sh\nprintf v2\n```", correct: true }, first.options[0]] },
      ...rest,
    ],
  });
  expect(preview).toContain("```md\n# コードの例\n````\n\n## 問題");
  expect(preview).toContain("- ✅\n  \n  ```sh\n  printf v2\n  ```\n- v1");
});
