import { READING_ENTRY_ID_LIMITS, type ReadingValidator } from "./validator.js";

export const READING_QUESTION_LIMITS = {
  ...READING_ENTRY_ID_LIMITS,
  minQuestions: 3,
  maxQuestions: 20,
  maxPromptLength: 1000,
  minOptions: 2,
  maxOptions: 6,
  maxLabelLength: 500,
  maxExplanationLength: 2000,
  singleCorrectOptions: 1,
  minMultipleCorrectOptions: 2,
  minIncorrectOptions: 1,
} as const;

const limits = READING_QUESTION_LIMITS;

export type ReadingQuestionKind = "single" | "multiple";

export interface ReadingQuestionOption {
  label: string;
  correct: boolean;
}

export interface ReadingQuestion {
  id: string;
  kind: ReadingQuestionKind;
  prompt: string;
  options: ReadingQuestionOption[];
  explanation: string;
}

/**
 * 取り込み直しで、復習カードを保てる問題か。同じ ID で kind・問題文・選択肢 (文言と正解) が
 * 同じなら true。解説・ページだけの変更は問題の中身を変えないので true になる。
 */
export function isSameReadingQuestion(
  previous: Pick<ReadingQuestion, "kind" | "prompt" | "options">,
  next: Pick<ReadingQuestion, "kind" | "prompt" | "options">,
): boolean {
  return (
    previous.kind === next.kind &&
    previous.prompt === next.prompt &&
    previous.options.length === next.options.length &&
    previous.options.every(
      (option, index) =>
        option.label === next.options[index]?.label &&
        Boolean(option.correct) === Boolean(next.options[index]?.correct),
    )
  );
}

/**
 * 取り込み直しのあとも復習カードを保つ問題の ID。新しい問題のうち、同じ ID の旧問題と
 * `isSameReadingQuestion` で一致するものだけ。これ以外の ID のカードは削除する。
 */
export function keptReadingQuestionIds(
  previous: readonly Pick<ReadingQuestion, "id" | "kind" | "prompt" | "options">[],
  next: readonly Pick<ReadingQuestion, "id" | "kind" | "prompt" | "options">[],
): string[] {
  const byId = new Map(previous.map((question) => [question.id, question]));
  return next.flatMap((question) => {
    const old = byId.get(question.id);
    return old && isSameReadingQuestion(old, question) ? [question.id] : [];
  });
}

export const READING_QUESTION_WARNING_LIMITS = {
  minOptionsForLengthWarning: 3,
  minQuestionsForLengthWarning: 5,
  longestCorrectWarningRatio: 0.7,
} as const;

export function longestCorrectAnswerWarning(
  field: string,
  groups: readonly { questions: readonly ReadingQuestion[]; idPrefix?: string }[],
): string | undefined {
  const { minOptionsForLengthWarning, minQuestionsForLengthWarning, longestCorrectWarningRatio } =
    READING_QUESTION_WARNING_LIMITS;
  let eligible = 0;
  const longestCorrect: string[] = [];
  for (const { questions, idPrefix = "" } of groups) {
    for (const question of questions) {
      if (question.kind !== "single" || question.options.length < minOptionsForLengthWarning)
        continue;
      eligible++;
      const correct = question.options.find((option) => option.correct);
      if (
        correct &&
        question.options.every(
          (option) => option.correct || option.label.length < correct.label.length,
        )
      ) {
        longestCorrect.push(`${idPrefix}${question.id}`);
      }
    }
  }
  if (
    eligible >= minQuestionsForLengthWarning &&
    longestCorrect.length / eligible >= longestCorrectWarningRatio
  ) {
    return `${field}: 選択肢が ${minOptionsForLengthWarning} 個以上の「1 つ選ぶ」問題 ${eligible} 問のうち、${longestCorrect.length} 問で正解がほかのどの選択肢よりも長いです (${longestCorrect.join("、")})`;
  }
}

type PageSettings = { page: { maxLength: number } };

export function readReadingQuestion(
  input: unknown,
  field: string,
  validator: ReadingValidator,
  questionIds: Set<string>,
  settings: PageSettings,
): (ReadingQuestion & { page: string | null }) | null;
export function readReadingQuestion(
  input: unknown,
  field: string,
  validator: ReadingValidator,
  questionIds: Set<string>,
  settings?: PageSettings,
): ReadingQuestion | null;
export function readReadingQuestion(
  input: unknown,
  field: string,
  validator: ReadingValidator,
  questionIds: Set<string>,
  settings?: PageSettings,
): (ReadingQuestion & { page?: string | null }) | null {
  const keys = ["id", "kind", "prompt", "options", "explanation"];
  if (settings) keys.push("page");
  const question = validator.record(input, field, keys);
  if (!question) return null;

  const id = validator.id(question.id, `${field}.id`, questionIds);
  const kind = typeof question.kind === "string" ? question.kind.trim() : question.kind;
  if (kind !== "single" && kind !== "multiple") {
    validator.add(`${field}.kind`, '"single" か "multiple" を指定してください');
  }
  const prompt = validator.string(question.prompt, `${field}.prompt`, limits.maxPromptLength, true);
  const optionsField = `${field}.options`;
  const rawOptions = validator.list(
    question.options,
    optionsField,
    limits.minOptions,
    limits.maxOptions,
  );
  const options: ReadingQuestionOption[] = [];
  const labels = new Set<string>();
  let canCountAnswers = Array.isArray(question.options);
  for (const [index, inputOption] of rawOptions.entries()) {
    const at = `${optionsField}[${index}]`;
    const option = validator.record(inputOption, at, ["label", "correct"]);
    if (!option) {
      canCountAnswers = false;
      continue;
    }
    const label = validator.string(option.label, `${at}.label`, limits.maxLabelLength, true);
    if (label) validator.unique(label, `${at}.label`, labels);
    if (Object.hasOwn(option, "correct") && typeof option.correct !== "boolean") {
      validator.add(`${at}.correct`, "true か false を指定してください");
      canCountAnswers = false;
    }
    options.push({ label, correct: option.correct === true });
  }
  if (canCountAnswers) {
    const correctCount = options.filter((option) => option.correct).length;
    if (kind === "single" && correctCount !== limits.singleCorrectOptions) {
      validator.add(
        optionsField,
        `single の正解は ${limits.singleCorrectOptions} 個にしてください`,
      );
    }
    if (kind === "multiple" && correctCount < limits.minMultipleCorrectOptions) {
      validator.add(
        optionsField,
        `multiple の正解は ${limits.minMultipleCorrectOptions} 個以上にしてください`,
      );
    }
    if (options.length - correctCount < limits.minIncorrectOptions) {
      validator.add(
        optionsField,
        `不正解の選択肢を ${limits.minIncorrectOptions} 個以上入れてください`,
      );
    }
  }

  const explanation = validator.string(
    question.explanation,
    `${field}.explanation`,
    limits.maxExplanationLength,
    true,
  );
  const page = settings
    ? validator.optionalString(question.page, `${field}.page`, settings.page.maxLength)
    : undefined;
  if (kind !== "single" && kind !== "multiple") return null;
  const result: ReadingQuestion = { id, kind, prompt, options, explanation };
  return page === undefined ? result : { ...result, page };
}

type QuestionListSettings = { min: number; max: number; questionIds?: Set<string> };

export function readReadingQuestions(
  input: unknown,
  field: string,
  validator: ReadingValidator,
  settings: QuestionListSettings & PageSettings,
): (ReadingQuestion & { page: string | null })[];
export function readReadingQuestions(
  input: unknown,
  field: string,
  validator: ReadingValidator,
  settings: QuestionListSettings & Partial<PageSettings>,
): ReadingQuestion[];
export function readReadingQuestions(
  input: unknown,
  field: string,
  validator: ReadingValidator,
  { min, max, questionIds = new Set(), page }: QuestionListSettings & Partial<PageSettings>,
): ReadingQuestion[] {
  const rawQuestions = validator.list(input, field, min, max);
  const pageSettings = page ? { page } : undefined;
  const questions: ReadingQuestion[] = [];
  for (const [index, rawQuestion] of rawQuestions.entries()) {
    const question = readReadingQuestion(
      rawQuestion,
      `${field}[${index}]`,
      validator,
      questionIds,
      pageSettings,
    );
    if (question) questions.push(question);
  }
  return questions;
}
