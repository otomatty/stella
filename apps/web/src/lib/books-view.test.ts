import { describe, expect, it } from "vitest";
import type { BookDetail } from "@stella/shared/books/book-api";
import {
  bookContinueAction,
  bookFileJsonError,
  bookFileSizeError,
  bookImportChanges,
  chapterStatusLabel,
} from "./books-view";

describe("本の画面の表示", () => {
  const chapters: BookDetail["chapters"] = [
    {
      id: "first",
      key: "ch-1",
      order: 0,
      title: "第1章",
      pages: null,
      questionCount: 10,
      status: "passed",
      bestScore: 80,
    },
  ];

  it("最初の未合格の章を案内し、読了した本は最初から案内する", () => {
    expect(bookContinueAction({ nextChapterId: "next", chapters })).toEqual({
      chapterId: "next",
      label: "続きから",
    });
    expect(bookContinueAction({ nextChapterId: null, chapters })).toEqual({
      chapterId: "first",
      label: "最初から読み直す",
    });
    expect(bookContinueAction({ nextChapterId: null, chapters: [] })).toBeNull();
  });

  it("章の状態は言葉で区別する", () => {
    expect(chapterStatusLabel).toEqual({ new: "まだ", opened: "開いた", passed: "合格" });
  });

  it("更新で増減する章と変わる問題の数を案内する", () => {
    const preview = { title: "本", chapterCount: 12, questionCount: 120, warnings: [] };
    expect(bookImportChanges({ ...preview, mode: "create" })).toEqual([]);
    expect(
      bookImportChanges({
        ...preview,
        mode: "update",
        changes: {
          addedChapters: 1,
          removedChapters: 2,
          changedChapters: 3,
          unchangedChapters: 8,
          changedQuestions: 4,
        },
      }),
    ).toEqual(["増える章 1 件", "消える章 2 件", "変わる章 3 件", "変わる問題 4 件"]);
  });

  it("サイズ上限ぴったりのファイルは読み、超過したファイルを止める", () => {
    expect(bookFileSizeError(2_000_000)).toBeNull();
    expect(bookFileSizeError(2_000_001)).toContain("2,000,000");
  });

  it("JSON として読めないファイルを止める", () => {
    expect(bookFileJsonError(' { "title": "本" } ')).toBeNull();
    expect(bookFileJsonError('{"title":}')).toContain("JSON");
  });
});
