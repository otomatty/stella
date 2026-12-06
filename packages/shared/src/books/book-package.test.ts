import { describe, expect, it } from "vitest";
import {
  BOOK_PACKAGE_LIMITS as limits,
  bookPackageWarnings,
  parseBookChapter,
  parseBookPackage,
  parseBookPackageText,
  summarizeBookPackage,
} from "./book-package";

function question(id: string) {
  return {
    id,
    kind: "single",
    prompt: " どの舟を選びますか？ ",
    options: [{ label: " 青い舟 ", correct: true }, { label: " 白い舟 " }, { label: " 黄の舟 " }],
    explanation: " 青い舟が出航します。 ",
    page: " p.1 ",
  };
}

function chapter(id = "ch01", count = 3) {
  return {
    id,
    title: " 舟を選ぶ ",
    pages: " p.1-4 ",
    keyPoints: [" 舟を探す ", " 色を確かめる ", " 出航を待つ "],
    summary: " 舟の選び方です。 ",
    questions: Array.from({ length: count }, (_, index) => question(`${id}-q${index + 1}`)),
  };
}

function book() {
  return {
    format: " stella-book ",
    version: 2,
    id: " 6F1C2A8E-1B2C-4D3E-8F90-123456789ABC ",
    title: " 架空の舟の本 ",
    authors: [" 著者 "],
    isbn: " 0-123 45678-x ",
    edition: " 第1版 ",
    chapters: [chapter()],
  };
}

function errorsFor(input: unknown): string[] {
  const parsed = parseBookPackage(input);
  if (parsed.ok) throw new Error("検査は失敗するはずです");
  return parsed.errors;
}

function setField(input: object, path: string, value: unknown) {
  const [root, ...keys] = path.replace(/\[(\d+)\]/g, ".$1").split(".");
  const fields = [root, ...keys];
  const key = fields.pop() as string;
  const parent = fields.reduce((record, field) => Reflect.get(record, field), input);
  if (value === undefined) Reflect.deleteProperty(parent, key);
  else Reflect.set(parent, key, value);
}

describe("parseBookPackage", () => {
  it("正しい入力の値を正規化して再読込できる", () => {
    const input = book();
    input.chapters[0].id = " ch01 ";
    input.chapters[0].questions[0].id = " ch01-q1 ";
    input.chapters[0].questions[0].kind = " single ";
    const parsed = parseBookPackage(input);
    expect(parsed).toMatchObject({
      ok: true,
      value: {
        format: "stella-book",
        version: 2,
        id: "6f1c2a8e-1b2c-4d3e-8f90-123456789abc",
        title: "架空の舟の本",
        authors: ["著者"],
        isbn: "012345678X",
        edition: "第1版",
        chapters: [
          {
            id: "ch01",
            title: "舟を選ぶ",
            pages: "p.1-4",
            keyPoints: ["舟を探す", "色を確かめる", "出航を待つ"],
            summary: "舟の選び方です。",
            questions: [
              {
                id: "ch01-q1",
                kind: "single",
                prompt: "どの舟を選びますか？",
                options: [
                  { label: "青い舟", correct: true },
                  { label: "白い舟", correct: false },
                  { label: "黄の舟", correct: false },
                ],
                explanation: "青い舟が出航します。",
                page: "p.1",
              },
              expect.any(Object),
              expect.any(Object),
            ],
          },
        ],
      },
    });
    if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
    expect(parseBookPackageText(JSON.stringify(parsed.value))).toEqual(parsed);
    expect(summarizeBookPackage(parsed.value)).toEqual({
      chapterCount: 1,
      questionCount: 3,
      chapters: [
        {
          id: "ch01",
          title: "舟を選ぶ",
          questionCount: 3,
          summaryLength: "舟の選び方です。".length,
        },
      ],
    });
  });

  it("省略した項目を正規化する", () => {
    const { authors, isbn, edition, ...input } = book();
    const { pages, ...rawChapter } = input.chapters[0];
    const { page, ...rawQuestion } = rawChapter.questions[0];
    const parsed = parseBookPackage({
      ...input,
      chapters: [{ ...rawChapter, questions: [rawQuestion, ...rawChapter.questions.slice(1)] }],
    });
    expect(parsed).toMatchObject({
      ok: true,
      value: {
        authors: [],
        isbn: null,
        edition: null,
        chapters: [
          { pages: null, questions: [{ page: null }, expect.any(Object), expect.any(Object)] },
        ],
      },
    });
    if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
    expect(parseBookPackage(parsed.value)).toEqual(parsed);
  });

  it.each([null, [], "本", 2])("トップはオブジェクトを要求する (%j)", (value) => {
    expect(errorsFor(value)).toEqual(["book: オブジェクトにしてください"]);
  });

  it.each([
    ["format", "book"],
    ["version", 1],
    ["version", "2"],
    ["id", "invalid"],
    ["authors", "著者"],
    ["authors", Array.from({ length: limits.maxAuthors + 1 }, () => "人")],
    ["isbn", "012345678"],
    ["isbn", "01234567890"],
    ["isbn", "012345678901X"],
    ["isbn", 9784000000000],
    ["chapters", []],
    ["chapters", {}],
    [
      "chapters",
      Array.from({ length: limits.maxChapters + 1 }, (_, index) => chapter(`ch${index}`)),
    ],
    ["chapters[0]", []],
    ["chapters[0].id", ""],
    ["chapters[0].id", "a".repeat(limits.maxIdLength + 1)],
    ["chapters[0].id", "CH01"],
    ["chapters[0].id", "ch/01"],
    ["chapters[0].keyPoints", ["1", "2"]],
    ["chapters[0].keyPoints", ["1", "2", "3", "4", "5", "6"]],
    ["chapters[0].questions", [question("q1"), question("q2")]],
    ["chapters[0].questions", chapter("ch01", limits.maxQuestions + 1).questions],
    ["chapters[0].questions[0]", 0],
    ["chapters[0].questions[0].id", ""],
    ["chapters[0].questions[0].id", "x".repeat(limits.maxIdLength + 1)],
    ["chapters[0].questions[0].id", "Q01"],
    ["chapters[0].questions[0].kind", "other"],
    ["chapters[0].questions[0].options", [{ label: "1", correct: true }]],
    [
      "chapters[0].questions[0].options",
      Array.from({ length: limits.maxOptions + 1 }, (_, index) => ({
        label: String(index),
        correct: index === 0,
      })),
    ],
    ["chapters[0].questions[0].options[0]", "青"],
    ["chapters[0].questions[0].options[0].correct", "true"],
    ["chapters[0].questions[0].options[0].correct", null],
    ["chapters[0].questions[0].options[1].label", "青い舟"],
    ["chapters[0].questions[0].explanation", undefined],
    ["chapters[0].questions[0].prompt", 3],
  ])("入力の違反を %s で報告する", (path, value) => {
    const input = book();
    setField(input, path, value);
    expect(errorsFor(input).some((error) => error.startsWith(`${path}: `))).toBe(true);
  });

  it.each([
    ["title", limits.maxTitleLength],
    ["authors[0]", limits.maxAuthorLength],
    ["edition", limits.maxEditionLength],
    ["chapters[0].title", limits.maxTitleLength],
    ["chapters[0].pages", limits.maxPageLength],
    ["chapters[0].keyPoints[0]", limits.maxKeyPointLength],
    ["chapters[0].summary", limits.maxSummaryLength],
    ["chapters[0].questions[0].prompt", limits.maxPromptLength],
    ["chapters[0].questions[0].options[0].label", limits.maxLabelLength],
    ["chapters[0].questions[0].explanation", limits.maxExplanationLength],
    ["chapters[0].questions[0].page", limits.maxPageLength],
  ])("文字数をトリム後に数える (%s)", (path, max) => {
    const input = book();
    for (const length of [1, max]) {
      setField(input, path, ` ${"舟".repeat(length)} `);
      expect(parseBookPackage(input)).toMatchObject({ ok: true });
    }
    for (const length of [0, max + 1]) {
      setField(input, path, ` ${"舟".repeat(length)} `);
      expect(errorsFor(input)).toContain(`${path}: 1〜${max} 文字で指定してください`);
    }
  });

  it("章、要点、問題、選択肢、著者の上限と ID の境界を受け付ける", () => {
    const input = {
      ...book(),
      isbn: "978-4-0000-0000-0",
      authors: Array.from({ length: limits.maxAuthors }, () => "人"),
      chapters: Array.from({ length: limits.maxChapters }, (_, index) => chapter(`ch${index}`)),
    };
    const first = chapter("a".repeat(limits.maxIdLength), limits.maxQuestions);
    first.id = "a".repeat(limits.maxIdLength);
    first.keyPoints = ["1", "2", "3", "4", "5"];
    first.questions = first.questions.map((item, index) => ({
      ...item,
      id: (index + 1).toString().padStart(limits.maxIdLength, "0"),
      options: Array.from(
        { length: index === 0 ? limits.minOptions : limits.maxOptions },
        (_, option) => ({ label: String(option), correct: option === 0 }),
      ),
    }));
    input.chapters[0] = first;
    input.chapters[1].id = "_";
    input.chapters[1].questions[0].id = "-";
    expect(parseBookPackage(input)).toMatchObject({ ok: true, value: { isbn: "9784000000000" } });
  });

  it.each([
    ["single", [false, false], "single の正解は 1 個"],
    ["single", [true, true, false], "single の正解は 1 個"],
    ["multiple", [true, false], "multiple の正解は 2 個以上"],
    ["single", [true, true], "不正解の選択肢を 1 個以上"],
    ["multiple", [true, true], "不正解の選択肢を 1 個以上"],
  ])("正解数を検査する (%s, %j)", (kind, correct, message) => {
    const input = book();
    const item = input.chapters[0].questions[0];
    item.kind = kind;
    item.options = correct.map((option, index) => ({ label: String(index), correct: option }));
    expect(errorsFor(input)).toEqual(
      expect.arrayContaining([
        expect.stringContaining(`chapters[0].questions[0].options: ${message}`),
      ]),
    );
  });

  it.each([
    "chapters[0].keyPoints[0]",
    "chapters[0].summary",
    "chapters[0].questions[0].prompt",
    "chapters[0].questions[0].options[0].label",
    "chapters[0].questions[0].explanation",
  ])("%s に画像の記法は使えない", (path) => {
    const input = book();
    setField(input, path, "前 ![図](./picture.png) 後");
    expect(errorsFor(input)).toContain(`${path}: 画像の記法は使えません`);
  });

  it("通常のリンクと文字として書いた画像の記法を受け付ける", () => {
    const input = book();
    input.chapters[0].summary = "[リンク](./ref) と \\![画像](./picture.png) と ![書きかけ](";
    expect(parseBookPackage(input)).toMatchObject({ ok: true });
  });

  it("multiple は正解が 2 個、不正解が 1 個でも通る", () => {
    const input = book();
    const item = input.chapters[0].questions[0];
    item.kind = "multiple";
    item.options[1].correct = true;
    expect(parseBookPackage(input)).toMatchObject({ ok: true });
  });

  it.each([
    "![a](b.png)",
    "![a](<b c.png>)",
    "![a](b c.png)",
    "![a][b]",
    "![a][]",
    "![図]\n\n[図]: https://example.com/a.png",
    "![Foo  Bar]\n\n   [foo bar]: ./ref",
    "```code``` ![x](https://example.com/a.png)",
    "![図 [詳細]](https://example.com/a.png)",
    "![図\\]詳細](https://example.com/a.png)",
    "![図 [詳細]][ref]\n\n[ref]: https://example.com/a.png",
    "![a ![b](x)]",
  ])("画像の記法 %s を拒否する", (summary) => {
    const input = book();
    input.chapters[0].summary = summary;
    expect(errorsFor(input)).toEqual(["chapters[0].summary: 画像の記法は使えません"]);
  });

  it.each([
    "`![a](b.png)`",
    "`` ` ![a](b.png) ``",
    "```md\n![a](b.png)\n```",
    "~~~\n![a][b]\n```\n![c][]\n~~~",
    "~~~\n![a](b.png)",
    "\\![a](b.png)",
    "!\\[a](b.png)",
    "[a](b)",
    "a[1] と (b)",
    "![注意]",
    "![a]\n\n[b]: ./ref",
    "```code``` と ![x] と ```\n```\n![a]\n\n[b]: ./ref",
    "![a\n\n](b)",
    "![a](b\n\nc)",
    "![a]\n\n`注記\n[a]: ./ref\n`",
    "注意! [リンク](https://example.com) と [a [b]] の話",
  ])("画像にあたらない記法 %j は通る", (summary) => {
    const input = book();
    input.chapters[0].summary = summary;
    expect(parseBookPackage(input)).toMatchObject({ ok: true });
  });

  it.each([
    ["![", 100_000],
    ["![a](", 50_000],
  ])("閉じない画像の書きかけ %j を %i 回並べても 1 秒以内に検査する", (marker, count) => {
    const input = book();
    input.chapters[0].summary = marker.repeat(count);
    const start = performance.now();
    const errors = errorsFor(input);
    expect(performance.now() - start).toBeLessThan(1000);
    expect(errors).toEqual(["chapters[0].summary: 1〜4000 文字で指定してください"]);
  });

  it("疎な配列の空きを各要素の誤りとして検査する", () => {
    const input = book();
    input.chapters[0].keyPoints = new Array(3);
    input.authors = new Array(2);
    const errors = errorsFor(input);
    expect(errors).toContain("chapters[0].keyPoints[0]: 1〜200 文字で指定してください");
    expect(errors).toContain("authors[1]: 1〜100 文字で指定してください");
  });

  it("章を 10 万個渡しても上限までの章だけを検査する", () => {
    const errors = errorsFor({ ...book(), chapters: Array.from({ length: 100_000 }, () => ({})) });
    expect(errors[0]).toBe("chapters: 1〜100 個の配列にしてください");
    const fields = new Set(errors.slice(1).map((error) => error.split(".")[0]));
    expect([...fields]).toEqual(
      Array.from({ length: limits.maxChapters }, (_, index) => `chapters[${index}]`),
    );
  });

  it("項目の上限内でも、正規化した JSON の合計が 2 MB を超えると拒否する", () => {
    const chapters = Array.from({ length: limits.maxChapters }, (_, index) => {
      const entry = chapter(`ch${index}`);
      entry.summary = "舟".repeat(limits.maxSummaryLength);
      for (const question of entry.questions)
        question.explanation = "舟".repeat(limits.maxExplanationLength);
      return entry;
    });
    expect(parseBookChapter(chapters[0], "chapter")).toMatchObject({ ok: true });
    expect(errorsFor({ ...book(), chapters })).toEqual([
      `book: UTF-8 で ${limits.maxBytes} バイトまでです`,
    ]);
  });

  it("章と問題の重複を別の項目のエラーと一緒に返す", () => {
    const input = { ...book(), title: "", chapters: [chapter(), chapter()] };
    input.chapters[0].questions[0].explanation = "";
    expect(errorsFor(input)).toEqual([
      "title: 1〜200 文字で指定してください",
      "chapters[0].questions[0].explanation: 1〜2000 文字で指定してください",
      'chapters[1].id: "ch01" が重複しています',
      'chapters[1].questions[0].id: "ch01-q1" が重複しています',
      'chapters[1].questions[1].id: "ch01-q2" が重複しています',
      'chapters[1].questions[2].id: "ch01-q3" が重複しています',
    ]);
  });

  it("未知のキーを各階層で拒否し、継承した値を読まない", () => {
    const input = book();
    setField(input, "constructor", {});
    setField(input, "chapters[0].other", 0);
    setField(input, "chapters[0].questions[0].toString", "no");
    Object.defineProperty(input.chapters[0].questions[0].options[0], "__proto__", {
      value: { polluted: true },
      enumerable: true,
    });
    expect(errorsFor(input)).toEqual([
      "constructor: 知らない項目です",
      "chapters[0].other: 知らない項目です",
      "chapters[0].questions[0].toString: 知らない項目です",
      "chapters[0].questions[0].options[0].__proto__: 知らない項目です",
    ]);
    expect(errorsFor(Object.create(book()))[0]).toMatch(/^format:/);
    const special = book();
    special.chapters[0].id = "__proto__";
    special.chapters[0].questions[0].id = "constructor";
    expect(parseBookPackage(special)).toMatchObject({ ok: true });
  });

  it("単体の章のエラーに指定された場所を表示する", () => {
    expect(parseBookChapter({ ...chapter(), summary: "" }, "chapters/ch01.json")).toEqual({
      ok: false,
      errors: ["chapters/ch01.json.summary: 1〜4000 文字で指定してください"],
    });
  });
});

describe("parseBookPackageText", () => {
  it("UTF-8 の上限ちょうどの JSON を読み、1 バイトの超過と壊れた JSON を拒否する", () => {
    const base = JSON.stringify({ ...book(), title: "舟" });
    const text = base.padEnd(base.length + limits.maxBytes - Buffer.byteLength(base), " ");
    expect(text.length).toBeLessThan(limits.maxBytes);
    expect(parseBookPackageText(text)).toMatchObject({ ok: true });
    expect(parseBookPackageText(`${text} `)).toEqual({
      ok: false,
      errors: [`book: UTF-8 で ${limits.maxBytes} バイトまでです`],
    });
    expect(parseBookPackageText("{")).toEqual({
      ok: false,
      errors: ["book: JSON として読めません"],
    });
  });
});

describe("bookPackageWarnings", () => {
  it("正解と最長の不正解が同じ長さなら注意に数えない", () => {
    const first = chapter("ch01", 5);
    first.summary = "舟".repeat(limits.shortSummaryLength);
    for (const item of first.questions.slice(0, 3)) item.options[0].label = "長い正解";
    const parsed = parseBookPackage({ ...book(), chapters: [first] });
    if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
    expect(bookPackageWarnings(parsed.value)).toEqual([]);
  });

  it("ページのない問題を章ごとにまとめ、300 文字未満を知らせる", () => {
    const first = chapter();
    first.summary = "舟".repeat(limits.shortSummaryLength - 1);
    first.questions[0].page = "";
    first.questions[2].page = "";
    const other = chapter("ch02");
    other.summary = "舟".repeat(limits.shortSummaryLength);
    const parsed = parseBookPackage({
      ...book(),
      chapters: [first, other].map((item) => ({
        ...item,
        questions: item.questions.map((entry) => ({ ...entry, page: entry.page || null })),
      })),
    });
    if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
    expect(bookPackageWarnings(parsed.value)).toEqual([
      "章 ch01「舟を選ぶ」: ページがない問題が 2 問あります (ch01-q1、ch01-q3)",
      "章 ch01「舟を選ぶ」: 要約が 300 文字未満です",
    ]);
  });

  it.each([
    [4, 4, false],
    [5, 4, true],
    [10, 7, true],
    [10, 6, false],
  ])("対象 %i 問中で正解だけが長い %i 問を数える", (eligible, longest, warned) => {
    const first = chapter("ch01", eligible + 2);
    first.summary = "舟".repeat(limits.shortSummaryLength);
    for (const [index, item] of first.questions.entries()) {
      if (index < longest) item.options[0].label = "とても長い正解";
      if (index === eligible) {
        item.kind = "multiple";
        item.options[1].correct = true;
      }
      if (index === eligible + 1) item.options.pop();
    }
    const parsed = parseBookPackage({ ...book(), chapters: [first] });
    if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
    const warnings = bookPackageWarnings(parsed.value);
    expect(warnings).toHaveLength(warned ? 1 : 0);
    if (warned) expect(warnings[0]).toContain(`問題 ${eligible} 問のうち、${longest} 問`);
  });
});
