import { describe, expect, it } from "vitest";
import type { ReadingQuestion } from "../reading/question.js";
import {
  ARTICLE_OUTLINE_MARKER,
  ARTICLE_PACKAGE_EXTENSION,
  type ArticlePackage,
  articlePackageWarnings,
  parseArticleContent,
  parseArticlePackage,
  parseArticlePackageText,
  summarizeArticlePackage,
} from "./article-package.js";

function question(index: number): ReadingQuestion {
  return {
    id: `q${index + 1}`,
    kind: "single",
    prompt: "ファイル名の版を進めるには？",
    options: [
      { label: "番号を増やす", correct: true },
      { label: "番号を減らす", correct: false },
    ],
    explanation: "変更したファイルの版を区別できます。",
  };
}

function article(): ArticlePackage {
  return {
    format: "stella-article",
    version: 1,
    id: "e61ad4d4-28a6-4f26-8d8e-4324bda632e8",
    title: "ファイル名で版を見分ける",
    summary: "ファイル名に日付と版を入れます。",
    keyPoints: ["日付の順をそろえる", "版は v1、v2 のように付ける", "名前の付け方をそろえる"],
    body: "## 名前の付け方\n\n`2026-12-08-meeting-v2.md` のように名付けます。",
    tags: ["ファイル操作"],
    questions: Array.from({ length: 3 }, (_, index) => question(index)),
  };
}

it("正しい記事を正規化し、JSON から同じ形で読み直せる", () => {
  const expected = article();
  const [first, ...rest] = expected.questions;
  const result = parseArticlePackage({
    ...expected,
    format: " stella-article ",
    id: ` ${expected.id.toUpperCase()} `,
    title: ` ${expected.title} `,
    tags: [" ファイル操作 "],
    questions: [
      { ...first, options: [{ label: "番号を増やす", correct: true }, { label: "番号を減らす" }] },
      ...rest,
    ],
  });
  expect(ARTICLE_PACKAGE_EXTENSION).toBe(".stellaarticle.json");
  expect(result).toEqual({ ok: true, value: expected });
  expect(parseArticlePackageText(JSON.stringify(expected))).toEqual(result);
});

it("形式、版、UUID、未知の項目を検査する", () => {
  expect(parseArticlePackage(null)).toEqual({
    ok: false,
    errors: ["article: オブジェクトにしてください"],
  });
  expect(
    parseArticlePackage({
      ...article(),
      format: "stella-book",
      version: "1",
      id: "abc",
      slug: "x",
    }),
  ).toEqual({
    ok: false,
    errors: [
      "slug: 知らない項目です",
      'format: "stella-article" を指定してください',
      "version: 1 を指定してください",
      "id: UUID を指定してください",
    ],
  });
});

it("各項目の上限ちょうどの入力を受け付ける", () => {
  const max = {
    ...article(),
    title: "t".repeat(200),
    summary: "s".repeat(300),
    keyPoints: Array<string>(5).fill("k".repeat(200)),
    body: "b".repeat(20_000),
    tags: Array.from({ length: 10 }, (_, index) => `t${index}`.padEnd(30, "x")),
    questions: Array.from({ length: 10 }, (_, index) => ({
      ...question(index),
      id: `q${index}`.padEnd(64, "x"),
      prompt: "p".repeat(1000),
      options: Array.from({ length: 6 }, (_, index) => ({
        label: `o${index}`.padEnd(500, "x"),
        correct: index === 0,
      })),
      explanation: "e".repeat(2000),
    })),
  };
  expect(parseArticlePackage(max)).toEqual({ ok: true, value: max });

  const min = { ...article(), title: "t", summary: "s", body: "b", keyPoints: ["a", "b", "c"] };
  expect(parseArticlePackage({ ...min, tags: [] }).ok).toBe(true);
  expect(parseArticlePackage({ ...min, tags: ["t"] }).ok).toBe(true);
});

it.each([
  ["title", { title: "x".repeat(201) }, "1〜200 文字で指定してください"],
  ["summary", { summary: "x".repeat(301) }, "1〜300 文字で指定してください"],
  ["keyPoints[0]", { keyPoints: ["x".repeat(201), "b", "c"] }, "1〜200 文字で指定してください"],
  ["body", { body: "x".repeat(20_001) }, "1〜20000 文字で指定してください"],
  ["tags[0]", { tags: ["x".repeat(31)] }, "1〜30 文字で指定してください"],
  ["keyPoints", { keyPoints: ["a", "b"] }, "3〜5 個の配列にしてください"],
  ["keyPoints", { keyPoints: Array<string>(6).fill("a") }, "3〜5 個の配列にしてください"],
  [
    "tags",
    { tags: Array.from({ length: 11 }, (_, index) => `tag${index}`) },
    "10 個までの配列にしてください",
  ],
  ["questions", { questions: [question(0), question(1)] }, "3〜10 個の配列にしてください"],
  [
    "questions",
    { questions: Array.from({ length: 11 }, (_, index) => question(index)) },
    "3〜10 個の配列にしてください",
  ],
] as const)("%s が範囲外なら拒否する", (field, changes, error) => {
  expect(parseArticlePackage({ ...article(), ...changes })).toEqual({
    ok: false,
    errors: [`${field}: ${error}`],
  });
});

it("空の文字列と正規化後のタグの重複を拒否する", () => {
  expect(
    parseArticlePackage({
      ...article(),
      title: " ",
      summary: " ",
      keyPoints: [" ", "b", "c"],
      body: " ",
      tags: [" ", "タグ", " タグ "],
    }),
  ).toEqual({
    ok: false,
    errors: [
      "title: 1〜200 文字で指定してください",
      "summary: 1〜300 文字で指定してください",
      "keyPoints[0]: 1〜200 文字で指定してください",
      "body: 1〜20000 文字で指定してください",
      "tags[0]: 1〜30 文字で指定してください",
      'tags[2]: "タグ" が重複しています',
    ],
  });
});

it("問題と選択肢の上限を共通の規則で検査する", () => {
  const options = Array.from({ length: 7 }, (_, index) => ({
    label: `o${index}`.padEnd(501, "x"),
    correct: index === 0,
  }));
  const questions = [
    {
      id: "q".repeat(65),
      kind: "single",
      prompt: "x".repeat(1001),
      options,
      explanation: "x".repeat(2001),
    },
    question(1),
    question(2),
  ];
  const result = parseArticlePackage({ ...article(), questions });
  if (result.ok) throw new Error("上限を超えた問題を読み込みました");
  expect(result.errors).toEqual([
    "questions[0].id: 英小文字・数字・-・_ の 1〜64 文字で指定してください",
    "questions[0].prompt: 1〜1000 文字で指定してください",
    "questions[0].options: 2〜6 個の配列にしてください",
    ...Array.from(
      { length: 6 },
      (_, index) => `questions[0].options[${index}].label: 1〜500 文字で指定してください`,
    ),
    "questions[0].explanation: 1〜2000 文字で指定してください",
  ]);
});

it("画像は Markdown の各項目で拒否し、コード中の画像の例は受け付ける", () => {
  const image = "![図](fig.png)";
  const input = article();
  const [first, ...rest] = input.questions;
  const result = parseArticlePackage({
    ...input,
    summary: image,
    keyPoints: [image, "二", "三"],
    body: "![図][fig]\n\n[fig]: fig.png",
    questions: [
      {
        ...first,
        prompt: image,
        options: [{ label: image, correct: true }, first.options[1]],
        explanation: image,
      },
      ...rest,
    ],
  });
  expect(result).toEqual({
    ok: false,
    errors: [
      "summary",
      "keyPoints[0]",
      "body",
      "questions[0].prompt",
      "questions[0].options[0].label",
      "questions[0].explanation",
    ].map((field) => `${field}: 画像の記法は使えません`),
  });
  expect(parseArticlePackage({ ...input, body: `\`\`\`md\n${image}\n\`\`\`` }).ok).toBe(true);
});

it("問題の page、選択肢の未知項目、問題 ID の重複を拒否する", () => {
  const first = question(0);
  expect(
    parseArticlePackage({
      ...article(),
      questions: [
        {
          ...first,
          page: null,
          options: [{ ...first.options[0], image: "fig.png" }, first.options[1]],
        },
        { ...first, id: ` ${first.id} ` },
        question(2),
      ],
    }),
  ).toEqual({
    ok: false,
    errors: [
      "questions[0].page: 知らない項目です",
      "questions[0].options[0].image: 知らない項目です",
      'questions[1].id: "q1" が重複しています',
    ],
  });
});

it("UTF-8 で上限ちょうどの JSON を受け付け、超過と壊れた JSON を拒否する", () => {
  const input = article();
  const json = JSON.stringify(input);
  const atLimit = json.padEnd(json.length + 300_000 - new TextEncoder().encode(json).length, " ");
  expect(parseArticlePackageText(atLimit)).toEqual({ ok: true, value: input });
  expect(parseArticlePackageText(`${atLimit} `)).toEqual({
    ok: false,
    errors: ["article: UTF-8 で 300000 バイトまでです"],
  });
  expect(parseArticlePackageText("{".repeat(300_001))).toEqual({
    ok: false,
    errors: ["article: UTF-8 で 300000 バイトまでです"],
  });
  expect(parseArticlePackageText("{")).toEqual({
    ok: false,
    errors: ["article: JSON として読めません"],
  });
});

it("項目ごとの上限内でも、正規化した JSON の容量が上限を超えるなら拒否する", () => {
  const input = {
    ...article(),
    body: "\0".repeat(20_000),
    questions: Array.from({ length: 10 }, (_, index) => ({
      ...question(index),
      prompt: "\0".repeat(1000),
      options: Array.from({ length: 6 }, (_, index) => ({
        label: `${index}`.padEnd(500, "\0"),
        correct: index === 0,
      })),
      explanation: "\0".repeat(2000),
    })),
  };
  expect(parseArticlePackage(input)).toEqual({
    ok: false,
    errors: ["article: UTF-8 で 300000 バイトまでです"],
  });
});

it("本文が 300 文字未満なら警告し、題と問題数と本文の長さをまとめる", () => {
  const input = { ...article(), body: "文".repeat(299) };
  expect(articlePackageWarnings(input)).toEqual(["記事: 本文が 300 文字未満です"]);
  expect(articlePackageWarnings({ ...input, body: "文".repeat(300) })).toEqual([]);
  expect(summarizeArticlePackage(input)).toEqual({
    title: input.title,
    questionCount: 3,
    bodyLength: 299,
  });
});

it("対象が 5 問以上で正解が単独最長の割合が 70% 以上なら警告する", () => {
  const input = { ...article(), body: "文".repeat(300) };
  const questions = Array.from(
    { length: 10 },
    (_, index): ReadingQuestion => ({
      ...question(index),
      options: [
        { label: index < 7 ? "最長の選択肢" : "同じ", correct: true },
        { label: "長さ", correct: false },
        { label: "短", correct: false },
      ],
    }),
  );
  expect(articlePackageWarnings({ ...input, questions })).toEqual([
    "記事全体: 選択肢が 3 個以上の「1 つ選ぶ」問題 10 問のうち、7 問で正解がほかのどの選択肢よりも長いです (q1、q2、q3、q4、q5、q6、q7)",
  ]);
  expect(articlePackageWarnings({ ...input, questions: questions.slice(1) })).toEqual([]);
  expect(articlePackageWarnings({ ...input, questions: questions.slice(0, 5) })).toHaveLength(1);
  const multiple: ReadingQuestion = {
    ...questions[4],
    kind: "multiple",
    options: [
      { label: "最長の選択肢", correct: true },
      { label: "長さ", correct: true },
      { label: "短", correct: false },
    ],
  };
  expect(
    articlePackageWarnings({
      ...input,
      questions: [...questions.slice(0, 4), multiple, question(5)],
    }),
  ).toEqual([]);
});

describe("parseArticleContent", () => {
  const { format: _f, version: _v, id: _i, ...content } = article();

  it("公開は取り込みと同じ規則で、同じ内容を通す", () => {
    expect(parseArticleContent(content, "publish")).toEqual({ ok: true, value: content });
    const result = parseArticleContent(
      { ...content, questions: content.questions.slice(0, 2) },
      "publish",
    );
    expect(result.ok).toBe(false);
  });

  it("公開では目印が残る本文を誤りにする", () => {
    const result = parseArticleContent(
      { ...content, body: `## 節\n\n${ARTICLE_OUTLINE_MARKER}` },
      "publish",
    );
    expect(result).toMatchObject({ ok: false });
    expect(parseArticleContent({ ...content, body: `${ARTICLE_OUTLINE_MARKER}` }, "draft").ok).toBe(
      true,
    );
  });

  it("下書きは題だけ必須で、要約・本文・要点・問題を空にできる", () => {
    expect(parseArticleContent({ title: "題" }, "draft")).toEqual({
      ok: true,
      value: { title: "題", summary: "", keyPoints: [], body: "", tags: [], questions: [] },
    });
    expect(parseArticleContent({ title: "題", summary: "", body: "" }, "publish").ok).toBe(false);
    expect(parseArticleContent({ summary: "要約" }, "draft").ok).toBe(false);
  });

  it("下書きでも上限・画像の記法・問題の形を検査する", () => {
    expect(parseArticleContent({ title: "題", body: "![図](a.png)" }, "draft").ok).toBe(false);
    expect(
      parseArticleContent({ title: "題", keyPoints: ["1", "2", "3", "4", "5", "6"] }, "draft").ok,
    ).toBe(false);
    expect(parseArticleContent({ title: "題", questions: [{ id: "q1" }] }, "draft").ok).toBe(false);
    expect(
      parseArticleContent(
        { title: "題", questions: Array.from({ length: 11 }, (_, i) => question(i)) },
        "draft",
      ).ok,
    ).toBe(false);
    expect(parseArticleContent({ title: "題", extra: 1 }, "draft").ok).toBe(false);
  });
});
