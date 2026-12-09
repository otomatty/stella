import type { SrsQuestionSource } from "./types.js";

/** 出どころの 1 行。ステージ名 / 本: 〈書名〉 第 n 章 / 記事: 〈題〉。 */
export function srsSourceLabel(source: SrsQuestionSource): string {
  switch (source.kind) {
    case "stage":
      return source.stage_title;
    case "book":
      return `本: ${source.book_title} 第 ${source.chapter_number} 章`;
    case "article":
      return `記事: ${source.title}`;
  }
}
