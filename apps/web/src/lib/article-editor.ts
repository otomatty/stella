import type {
  ArticleAudience,
  ArticleAudienceGroup,
  ArticleEditView,
} from "@stella/shared/articles/article-api";
import {
  ARTICLE_OUTLINE_MARKER,
  ARTICLE_PACKAGE_LIMITS,
  parseArticleContent,
} from "@stella/shared/articles/article-package";
import {
  READING_QUESTION_LIMITS,
  type ReadingQuestion,
  readReadingQuestion,
  readReadingQuestions,
} from "@stella/shared/reading/question";
import { ReadingValidator } from "@stella/shared/reading/validator";

export interface EditorQuestion extends ReadingQuestion {}

export interface EditorState {
  title: string;
  summary: string;
  keyPoints: string[];
  body: string;
  tagsText: string;
  questions: EditorQuestion[];
  audience: ArticleAudience;
  groupIds: string[];
}

export const REMOVED_GROUP_NAME = "選べなくなったグループ";

export function emptyEditorState(): EditorState {
  return {
    title: "",
    summary: "",
    keyPoints: ["", "", ""],
    body: "",
    tagsText: "",
    questions: [],
    audience: "app",
    groupIds: [],
  };
}

export function editorStateFromView(view: ArticleEditView): EditorState {
  return {
    title: view.title,
    summary: view.summary,
    keyPoints: view.keyPoints.length ? [...view.keyPoints] : ["", "", ""],
    body: view.body,
    tagsText: view.tags.join(", "),
    questions: view.questions.map((question) => ({
      ...question,
      options: question.options.map((option) => ({ ...option })),
    })),
    audience: view.audience,
    groupIds: [...view.groupIds],
  };
}

export function parseTags(text: string): string[] {
  return text
    .split(/[,、\n]/)
    .map((tag) => tag.trim())
    .filter(Boolean);
}

/** 空の要点・タグを除いた、API に送る内容。 */
export function editorContent(state: EditorState) {
  return {
    title: state.title.trim(),
    summary: state.summary.trim(),
    keyPoints: state.keyPoints.map((point) => point.trim()).filter(Boolean),
    body: state.body.trim(),
    tags: parseTags(state.tagsText),
    questions: state.questions,
  };
}

export function editorAudience(state: EditorState) {
  return {
    audience: state.audience,
    groupIds: state.audience === "groups" ? state.groupIds : [],
  };
}

/** 保存していない変更の判定に使う、状態の比較用の文字列。 */
export function editorSnapshot(state: EditorState): string {
  return JSON.stringify([editorContent(state), editorAudience(state)]);
}

export function markerCount(body: string): number {
  return body.split(ARTICLE_OUTLINE_MARKER).length - 1;
}

/** 次の問題の ID (`q01`、`q02`…)。使われている ID は飛ばす。 */
export function nextQuestionId(used: ReadonlySet<string>): string {
  for (let n = 1; ; n++) {
    const id = `q${String(n).padStart(2, "0")}`;
    if (!used.has(id)) return id;
  }
}

/** 足す問題の ID が既存と重なれば振り直す。既存の問題の ID は変えない。 */
export function assignQuestionIds(
  existing: readonly Pick<ReadingQuestion, "id">[],
  incoming: readonly ReadingQuestion[],
): ReadingQuestion[] {
  const used = new Set(existing.map(({ id }) => id));
  return incoming.map((question) => {
    const id = used.has(question.id) ? nextQuestionId(used) : question.id;
    used.add(id);
    return id === question.id ? question : { ...question, id };
  });
}

export function newQuestion(existing: readonly Pick<ReadingQuestion, "id">[]): EditorQuestion {
  return {
    id: nextQuestionId(new Set(existing.map(({ id }) => id))),
    kind: "single",
    prompt: "",
    options: [
      { label: "", correct: true },
      { label: "", correct: false },
    ],
    explanation: "",
  };
}

export type PastedQuestions =
  | { ok: true; questions: ReadingQuestion[] }
  | { ok: false; errors: string[] };

/** 貼り付けた JSON (`{"questions": [...]}` か問題の配列) を検査し、既存のあとに足せる形にする。 */
export function parsePastedQuestions(
  text: string,
  existing: readonly Pick<ReadingQuestion, "id">[],
): PastedQuestions {
  let input: unknown;
  try {
    input = JSON.parse(text);
  } catch {
    return { ok: false, errors: ["JSON として読めません"] };
  }
  const validator = new ReadingValidator("questions");
  let list: unknown = input;
  if (!Array.isArray(input)) {
    const record = validator.record(input, "", ["questions"]);
    if (!record) return { ok: false, errors: validator.errors };
    list = record.questions;
  }
  const max = ARTICLE_PACKAGE_LIMITS.maxQuestions;
  const questions = readReadingQuestions(list, "questions", validator, { min: 1, max });
  if (validator.errors.length) return { ok: false, errors: validator.errors };
  if (existing.length + questions.length > max) {
    return {
      ok: false,
      errors: [
        `問題は全部で ${max} 問までです (今 ${existing.length} 問、貼り付け ${questions.length} 問)`,
      ],
    };
  }
  return { ok: true, questions: assignQuestionIds(existing, questions) };
}

/** 問題 1 問の誤り (正解が無い、選択肢が足りないなど)。 */
export function questionErrors(question: ReadingQuestion): string[] {
  const validator = new ReadingValidator("question");
  readReadingQuestion(question, "問題", validator, new Set());
  return validator.errors.map((error) => error.replace(/^問題\.?/, ""));
}

export interface ArticleIssues {
  /** 公開できない理由。 */
  publish: string[];
  /** 下書きでも保存できない理由。 */
  draft: string[];
  markers: number;
}

/** 入力の状態から、下書きの保存と公開の可否を調べる。 */
export function articleIssues(state: EditorState): ArticleIssues {
  const content = editorContent(state);
  const markers = markerCount(content.body);
  const draft = parseArticleContent(content, "draft");
  const publish = parseArticleContent(content, "publish");
  const reasons = publish.ok ? [] : publish.errors.map((error) => error.replace(/^article: /, ""));
  if (state.audience === "groups" && state.groupIds.length === 0) {
    reasons.push("公開するグループを 1 つ以上選んでください");
  }
  return {
    publish: reasons,
    draft: draft.ok ? [] : draft.errors.map((error) => error.replace(/^article: /, "")),
    markers,
  };
}

export interface GroupChoice {
  id: string;
  name: string;
  hidden: boolean;
  /** 公開範囲に入っているが、今は選べない。 */
  unavailable: boolean;
}

/** 選べるグループと、すでに選んでいるが今は選べないグループを並べる。 */
export function audienceGroupChoices(
  available: readonly ArticleAudienceGroup[],
  selectedIds: readonly string[],
): GroupChoice[] {
  const known = new Set(available.map(({ id }) => id));
  return [
    ...available.map((group) => ({ ...group, unavailable: false })),
    ...selectedIds
      .filter((id) => !known.has(id))
      .map((id) => ({ id, name: REMOVED_GROUP_NAME, hidden: false, unavailable: true })),
  ];
}

/** 選んだグループのうち、自分が仲間の一覧から隠しているもの。 */
export function hiddenSelectedGroups(
  available: readonly ArticleAudienceGroup[],
  selectedIds: readonly string[],
): ArticleAudienceGroup[] {
  const selected = new Set(selectedIds);
  return available.filter((group) => group.hidden && selected.has(group.id));
}

export const questionLimits = READING_QUESTION_LIMITS;
