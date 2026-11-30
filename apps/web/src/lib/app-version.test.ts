import { describe, expect, it, vi } from "vitest";
import { APP_COMMIT, APP_VERSION, commitFromDocument, formatAppVersion } from "./app-version";

describe("commitFromDocument", () => {
  function documentWithCommit(commit: string | null) {
    const getAttribute = vi.fn(() => commit);
    const querySelector = vi.fn(() => (commit === null ? null : { getAttribute }));
    return {
      doc: { querySelector } as unknown as Pick<Document, "querySelector">,
      querySelector,
      getAttribute,
    };
  }

  it("stella-commit の meta からコミットを読む", () => {
    const { doc, querySelector, getAttribute } = documentWithCommit("abc1234");
    expect(commitFromDocument(doc)).toBe("abc1234");
    expect(querySelector).toHaveBeenCalledWith('meta[name="stella-commit"]');
    expect(getAttribute).toHaveBeenCalledWith("content");
  });

  it("meta がなければ null を返す", () => {
    expect(commitFromDocument(documentWithCommit(null).doc)).toBeNull();
  });

  it.each(["", "   "])("content が空なら null を返す (%j)", (commit) => {
    expect(commitFromDocument(documentWithCommit(commit).doc)).toBeNull();
  });

  it("document がない環境では null を返す", () => {
    expect(commitFromDocument(undefined)).toBeNull();
    expect(APP_COMMIT).toBeNull();
  });
});

describe("formatAppVersion", () => {
  it("コミットがあれば版の後ろに表示する", () => {
    expect(formatAppVersion("1.2.0", "abc1234")).toBe("v1.2.0 (abc1234)");
  });

  it("コミットがなければ版だけを表示する", () => {
    expect(formatAppVersion("1.2.0", null)).toBe("v1.2.0");
  });
});

it("テスト環境でも空でない版の文字列を返す", () => {
  expect(APP_VERSION).toMatch(/\S/);
});
