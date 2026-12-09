import { describe, expect, it } from "vitest";
import {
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
});
