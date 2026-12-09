import { expect, it } from "vitest";
import { srsSourceLabel } from "./source.js";

it("出どころを 1 行にする", () => {
  expect(srsSourceLabel({ kind: "stage", stage_id: "s", stage_title: "Git の基本" })).toBe(
    "Git の基本",
  );
  expect(
    srsSourceLabel({
      kind: "book",
      book_id: "b",
      book_title: "架空の本",
      chapter_id: "c",
      chapter_title: "はじめに",
      chapter_number: 3,
      page: "12-14",
    }),
  ).toBe("本: 架空の本 第 3 章");
  expect(srsSourceLabel({ kind: "article", article_id: "a", title: "ファイル名" })).toBe(
    "記事: ファイル名",
  );
});
