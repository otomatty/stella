import type { Block, Choice } from "./quiz";

export const blocks: Block[] = [
  { title: "いまの処理", kind: "card", b: 0, lines: ["構成と本文を、", "1 回の呼び出しで作る"] },
  { title: "利用者の連絡", kind: "bubble", b: 1, lines: ["返品の期限が", "書かれていません"] },
];

export const choices: Choice[] = [
  { id: "A", lines: ["構成と本文を 2 段に分け、", "間で構成を確かめる"] },
  { id: "B", lines: ["同じ 1 回の呼び出しで、", "頼み方を長く書く"] },
  { id: "C", lines: ["本文を書いたあとで、", "構成を確かめる"] },
];
