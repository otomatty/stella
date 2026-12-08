import { expect, it } from "vitest";
import { srsReviewTarget } from "./srs-source-link";

it("本の章と記事だけ見直しの宛先を返す", () => {
  expect(srsReviewTarget(undefined)).toBeNull();
  expect(srsReviewTarget({ kind: "stage", stage_id: "s", stage_title: "ステージ" })).toBeNull();
  expect(
    srsReviewTarget({
      kind: "book",
      book_id: "b",
      book_title: "本",
      chapter_id: "c",
      chapter_title: "はじめに",
      chapter_number: 1,
      page: "12",
    }),
  ).toEqual({ kind: "book", bookId: "b", chapterId: "c", label: "はじめにを見直す", page: "12" });
  expect(srsReviewTarget({ kind: "article", article_id: "a", title: "記事" })).toEqual({
    kind: "article",
    articleId: "a",
    label: "記事を見直す",
    page: null,
  });
});
