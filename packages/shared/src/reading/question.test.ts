import { describe, expect, it } from "vitest";
import {
  READING_QUESTION_LIMITS as limits,
  isSameReadingQuestion,
  keptReadingQuestionIds,
  readReadingQuestion,
  readReadingQuestions,
} from "./question.js";
import { ReadingValidator } from "./validator.js";

const single = {
  id: "q1",
  kind: "single",
  prompt: "問題文",
  options: [{ label: "正解", correct: true }, { label: "不正解" }],
  explanation: "解説",
};
const multiple = {
  ...single,
  kind: "multiple",
  options: [...single.options, { label: "もう一つの正解", correct: true }],
};
const pageSettings = { page: { maxLength: 50 } };

function read(input: unknown) {
  const validator = new ReadingValidator("article");
  const question = readReadingQuestion(input, "question", validator, new Set());
  return { question, errors: validator.errors };
}

describe("readReadingQuestion", () => {
  it.each([single, multiple])("$kind の問題を読む", (input) => {
    expect(read(input)).toEqual({
      question: {
        ...input,
        options: input.options.map(({ label, correct }) => ({ label, correct: correct === true })),
      },
      errors: [],
    });
  });

  it("知らない kind を断る", () => {
    expect(read({ ...single, kind: "other" })).toEqual({
      question: null,
      errors: ['question.kind: "single" か "multiple" を指定してください'],
    });
  });

  it.each([
    {
      name: "single の正解が 2 つ",
      input: { ...multiple, kind: "single" },
      message: "single の正解は 1 個にしてください",
    },
    {
      name: "multiple の正解が 1 つ",
      input: { ...single, kind: "multiple" },
      message: "multiple の正解は 2 個以上にしてください",
    },
    {
      name: "不正解がない",
      input: { ...multiple, options: multiple.options.filter(({ correct }) => correct) },
      message: "不正解の選択肢を 1 個以上入れてください",
    },
  ])("$name 場合は誤りにする", ({ input, message }) => {
    expect(read(input).errors).toEqual([`question.options: ${message}`]);
  });

  it("選択肢の前後の空白を除いて重複を調べる", () => {
    const options = [single.options[0], { label: " 正解 " }];
    expect(read({ ...single, options }).errors).toEqual([
      'question.options[1].label: "正解" が重複しています',
    ]);
  });

  it("問題文・選択肢・解説の順に画像の誤りを出す", () => {
    const image = "![図](figure.png)";
    expect(
      read({
        ...single,
        prompt: image,
        options: [single.options[0], { label: image }],
        explanation: image,
      }).errors,
    ).toEqual([
      "question.prompt: 画像の記法は使えません",
      "question.options[1].label: 画像の記法は使えません",
      "question.explanation: 画像の記法は使えません",
    ]);
  });

  it("page の許可がなければ知らない項目とする", () => {
    const { question, errors } = read({ ...single, page: "42" });
    expect(question).not.toHaveProperty("page");
    expect(errors).toEqual(["question.page: 知らない項目です"]);
  });

  it.each([
    [" 42–43 ", "42–43"],
    [undefined, null],
    [null, null],
  ])("page の許可があれば %s を読む", (page, expected) => {
    const validator = new ReadingValidator("book");
    const question = readReadingQuestion(
      { ...single, page },
      "question",
      validator,
      new Set(),
      pageSettings,
    );
    expect(question?.page).toBe(expected);
    expect(validator.errors).toEqual([]);
  });

  it("ID・問題文・選択肢・解説・page が上限ちょうどなら受け付ける", () => {
    const validator = new ReadingValidator("book");
    const options = Array.from({ length: limits.maxOptions }, (_, index) => ({
      label: `${index}${"字".repeat(limits.maxLabelLength - 1)}`,
      correct: index === 0,
    }));
    const input = {
      ...single,
      id: "a".repeat(limits.maxIdLength),
      prompt: "字".repeat(limits.maxPromptLength),
      options,
      explanation: "字".repeat(limits.maxExplanationLength),
      page: "1".repeat(pageSettings.page.maxLength),
    };
    expect(readReadingQuestion(input, "question", validator, new Set(), pageSettings)).toEqual(
      input,
    );
    expect(validator.errors).toEqual([]);
  });

  it("上限超過の誤りを項目の検査順に出す", () => {
    const validator = new ReadingValidator("book");
    const options = Array.from({ length: limits.maxOptions + 1 }, (_, index) => ({
      label: index === 0 ? "字".repeat(limits.maxLabelLength + 1) : String(index),
      correct: index === 0,
    }));
    const input = {
      ...single,
      id: "a".repeat(limits.maxIdLength + 1),
      prompt: "字".repeat(limits.maxPromptLength + 1),
      options,
      explanation: "字".repeat(limits.maxExplanationLength + 1),
      page: "1".repeat(pageSettings.page.maxLength + 1),
    };
    readReadingQuestion(input, "question", validator, new Set(), pageSettings);
    expect(validator.errors).toEqual([
      "question.id: 英小文字・数字・-・_ の 1〜64 文字で指定してください",
      "question.prompt: 1〜1000 文字で指定してください",
      "question.options: 2〜6 個の配列にしてください",
      "question.options[0].label: 1〜500 文字で指定してください",
      "question.explanation: 1〜2000 文字で指定してください",
      "question.page: 1〜50 文字で指定してください",
    ]);
  });
});

describe("readReadingQuestions", () => {
  const settings = { min: 2, max: 3 };

  it("同じ記事の中で前後の空白を除いた ID の重複を検出する", () => {
    const validator = new ReadingValidator("article");
    readReadingQuestions([single, { ...multiple, id: " q1 " }], "questions", validator, settings);
    expect(validator.errors).toEqual(['questions[1].id: "q1" が重複しています']);
  });

  it("渡された ID の集合で呼び出しをまたいだ重複を検出する", () => {
    const validator = new ReadingValidator("book");
    const shared = { ...settings, questionIds: new Set<string>() };
    readReadingQuestions(
      [single, { ...multiple, id: "q2" }],
      "chapters[0].questions",
      validator,
      shared,
    );
    expect(validator.errors).toEqual([]);
    readReadingQuestions(
      [{ ...single, id: "q3" }, multiple],
      "chapters[1].questions",
      validator,
      shared,
    );
    expect(validator.errors).toEqual(['chapters[1].questions[1].id: "q1" が重複しています']);
  });

  it("形式違反の ID が繰り返されても形式の誤りだけを返す", () => {
    const validator = new ReadingValidator("article");
    const invalid = { ...single, id: "Q1" };
    readReadingQuestions([invalid, invalid], "questions", validator, settings);
    expect(validator.errors).toEqual([
      "questions[0].id: 英小文字・数字・-・_ の 1〜64 文字で指定してください",
      "questions[1].id: 英小文字・数字・-・_ の 1〜64 文字で指定してください",
    ]);
  });

  it.each([
    { count: 1, returned: 1, errors: ["questions: 2〜3 個の配列にしてください"] },
    { count: 2, returned: 2, errors: [] },
    { count: 3, returned: 3, errors: [] },
    { count: 4, returned: 3, errors: ["questions: 2〜3 個の配列にしてください"] },
  ])("$count 問の入力を指定された下限と上限で検査する", ({ count, returned, errors }) => {
    const validator = new ReadingValidator("article");
    const input = Array.from({ length: count }, (_, index) => ({ ...single, id: `q${index + 1}` }));
    const questions = readReadingQuestions(input, "questions", validator, settings);
    expect(questions.map(({ id }) => id)).toEqual(input.slice(0, returned).map(({ id }) => id));
    expect(validator.errors).toEqual(errors);
  });
});

describe("isSameReadingQuestion / keptReadingQuestionIds", () => {
  const base = {
    id: "q1",
    kind: "single" as const,
    prompt: "問題文",
    options: [
      { label: "正解", correct: true },
      { label: "不正解", correct: false },
    ],
    explanation: "解説",
  };

  it("解説とページだけの変更は同じ問題とみなす", () => {
    expect(
      isSameReadingQuestion(base, { ...base, explanation: "別の解説", page: "12" } as never),
    ).toBe(true);
  });

  it.each([
    ["kind", { kind: "multiple" as const }],
    ["問題文", { prompt: "別の問題文" }],
    [
      "選択肢の文言",
      {
        options: [
          { label: "正解", correct: true },
          { label: "別", correct: false },
        ],
      },
    ],
    [
      "正解",
      {
        options: [
          { label: "正解", correct: false },
          { label: "不正解", correct: true },
        ],
      },
    ],
    ["選択肢の数", { options: [{ label: "正解", correct: true }] }],
  ])("%s が変わると別の問題とみなす", (_name, change) => {
    expect(isSameReadingQuestion(base, { ...base, ...change })).toBe(false);
  });

  it("保つ問題の ID だけを返す", () => {
    const other = { ...base, id: "q2" };
    expect(
      keptReadingQuestionIds(
        [base, other, { ...base, id: "gone" }],
        [base, { ...other, prompt: "変更" }, { ...base, id: "new" }],
      ),
    ).toEqual(["q1"]);
  });
});
