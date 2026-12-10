import { describe, expect, it } from "vitest";
import {
  articleIssues,
  assignQuestionIds,
  audienceGroupChoices,
  editorStateFromView,
  emptyEditorState,
  hiddenSelectedGroups,
  markerCount,
  newQuestion,
  nextQuestionId,
  parsePastedQuestions,
  parseTags,
  questionErrors,
} from "./article-editor";

const question = (id: string) => ({
  id,
  kind: "single" as const,
  prompt: "問題文",
  options: [
    { label: "正しい", correct: true },
    { label: "誤り", correct: false },
  ],
  explanation: "解説",
});

describe("question ids", () => {
  it("skips used ids", () => {
    expect(nextQuestionId(new Set(["q01", "q03"]))).toBe("q02");
    expect(nextQuestionId(new Set())).toBe("q01");
  });

  it("keeps existing ids and reassigns clashes in the incoming questions", () => {
    const result = assignQuestionIds(
      [{ id: "q01" }, { id: "q02" }],
      [question("q01"), question("x")],
    );
    expect(result.map(({ id }) => id)).toEqual(["q03", "x"]);
  });

  it("gives a new question an unused id", () => {
    expect(newQuestion([{ id: "q01" }]).id).toBe("q02");
  });
});

describe("parsePastedQuestions", () => {
  it("accepts an object or an array and reassigns clashing ids", () => {
    const text = JSON.stringify({ questions: [question("q01"), question("q02")] });
    const result = parsePastedQuestions(text, [{ id: "q01" }]);
    expect(result).toMatchObject({ ok: true });
    if (result.ok) expect(result.questions.map(({ id }) => id)).toEqual(["q02", "q03"]);
    expect(parsePastedQuestions(JSON.stringify([question("a")]), [])).toMatchObject({ ok: true });
  });

  it("lists errors", () => {
    const bad = {
      ...question("a"),
      options: [
        { label: "x", correct: false },
        { label: "y", correct: false },
      ],
    };
    const result = parsePastedQuestions(JSON.stringify([bad]), []);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.length).toBeGreaterThan(0);
    expect(parsePastedQuestions("{", [])).toEqual({ ok: false, errors: ["JSON として読めません"] });
  });

  it("rejects going over the limit", () => {
    const many = Array.from({ length: 4 }, (_, i) => question(`n${i}`));
    const existing = Array.from({ length: 8 }, (_, i) => ({ id: `q${i}` }));
    expect(parsePastedQuestions(JSON.stringify(many), existing).ok).toBe(false);
  });
});

describe("questionErrors", () => {
  it("is empty for a valid question and reports a missing correct option", () => {
    expect(questionErrors(question("q01"))).toEqual([]);
    const bad = {
      ...question("q01"),
      options: [
        { label: "a", correct: false },
        { label: "b", correct: false },
      ],
    };
    expect(questionErrors(bad).length).toBeGreaterThan(0);
  });
});

describe("articleIssues", () => {
  it("counts markers and blocks publishing", () => {
    expect(markerCount("a〔ここに書く〕b〔ここに書く〕")).toBe(2);
    const state = { ...emptyEditorState(), title: "題", body: "〔ここに書く〕" };
    const issues = articleIssues(state);
    expect(issues.markers).toBe(1);
    expect(issues.publish.length).toBeGreaterThan(0);
    expect(issues.draft).toEqual([]);
  });

  it("asks for a group when the audience is groups", () => {
    const issues = articleIssues({ ...emptyEditorState(), title: "題", audience: "groups" });
    expect(issues.publish).toContain("公開するグループを 1 つ以上選んでください");
  });
});

describe("groups and tags", () => {
  it("keeps selected groups that are no longer available", () => {
    const choices = audienceGroupChoices([{ id: "g1", name: "A", hidden: true }], ["g1", "gone"]);
    expect(choices.map(({ name, unavailable }) => [name, unavailable])).toEqual([
      ["A", false],
      ["選べなくなったグループ", true],
    ]);
    expect(hiddenSelectedGroups([{ id: "g1", name: "A", hidden: true }], ["g1"])).toHaveLength(1);
    expect(hiddenSelectedGroups([{ id: "g1", name: "A", hidden: true }], [])).toHaveLength(0);
  });

  it("parses tags", () => {
    expect(parseTags("a, b、 ,c")).toEqual(["a", "b", "c"]);
  });

  it("loads a view", () => {
    const state = editorStateFromView({
      id: "1",
      status: "draft",
      audience: "app",
      groupIds: [],
      revision: 1,
      withdrawnByAdmin: false,
      withdrawReason: null,
      title: "t",
      summary: "s",
      keyPoints: [],
      body: "b",
      tags: ["x"],
      questions: [],
    });
    expect(state.keyPoints).toHaveLength(3);
    expect(state.tagsText).toBe("x");
  });
});
