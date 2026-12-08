import type { ArticleImportPreview } from "@stella/shared/articles/article-api";
import { ARTICLE_PACKAGE_LIMITS } from "@stella/shared/articles/article-package";
import { describe, expect, it } from "vitest";
import { ApiClientError } from "./api-client";
import { articleImportErrors } from "./articles-api";
import {
  articleFileSizeError,
  articleImportChanges,
  articleProgressLabel,
  articleStatusTargets,
  articleTags,
  filterArticles,
} from "./articles-view";

describe("記事の画面の表示", () => {
  it("未読・読了・合格の表示を分ける", () => {
    expect(articleProgressLabel).toEqual({ new: "未読", opened: "読んだ", passed: "合格" });
  });

  it("タグを重複なく並べ、選んだタグと完全一致する記事を表示する", () => {
    const first = { tags: ["Git", "HTML"] };
    const second = { tags: ["GitHub", "HTML"] };
    const untagged = { tags: [] };
    const articles = [first, second, untagged];
    expect(articleTags(articles)).toEqual(["Git", "GitHub", "HTML"]);
    expect(filterArticles(articles, null)).toEqual(articles);
    expect(filterArticles(articles, "Git")).toEqual([first]);
    expect(filterArticles(articles, "CSS")).toEqual([]);
  });

  it("現在の状態で使える操作を出す", () => {
    expect(articleStatusTargets).toEqual({
      draft: ["published"],
      published: ["withdrawn", "draft"],
      withdrawn: ["published", "draft"],
    });
  });

  it("取り込みの更新で本文と問題の変更を案内する", () => {
    const preview: ArticleImportPreview = {
      mode: "create",
      title: "記事",
      questionCount: 3,
      bodyLength: 80,
      warnings: [],
    };
    expect(articleImportChanges(preview)).toEqual([]);
    const changes = { bodyChanged: true, changedQuestions: 2, removedQuestions: 1 };
    expect(articleImportChanges({ ...preview, mode: "update", changes })).toEqual([
      "本文に変更あり",
      "変わる問題 2 問",
      "消える問題 1 問",
    ]);
    expect(
      articleImportChanges({
        ...preview,
        mode: "update",
        changes: { ...changes, bodyChanged: false },
      })[0],
    ).toBe("本文に変更なし");
  });

  it("サイズ上限を超えたファイルを止める", () => {
    const { maxBytes } = ARTICLE_PACKAGE_LIMITS;
    expect(articleFileSizeError(maxBytes)).toBeNull();
    expect(articleFileSizeError(maxBytes + 1)).toContain("300,000 バイト");
  });

  it("取り込みの形式エラーを一覧で表示し、サイズ超過には API の文言を使う", () => {
    expect(
      articleImportErrors(
        new ApiClientError("形式を確認", 400, {
          error: "形式を確認",
          errors: ["題が必要です", "問題が必要です"],
        }),
      ),
    ).toEqual(["題が必要です", "問題が必要です"]);
    expect(
      articleImportErrors(
        new ApiClientError("サイズ超過", 413, {
          error: "サイズ超過",
        }),
      ),
    ).toEqual(["サイズ超過"]);
    expect(articleImportErrors(new Error("network"))).toEqual(["記事を取り込めませんでした"]);
  });
});
