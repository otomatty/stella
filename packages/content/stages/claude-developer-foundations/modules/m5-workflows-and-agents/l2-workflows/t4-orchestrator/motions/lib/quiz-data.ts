import type { Block, Choice } from "./quiz";

export const blocks: Block[] = [
  { title: "依頼", kind: "card", b: 0, lines: ["「この機能を足して」", "という依頼が次々に届く"] },
  { title: "条件", kind: "card", b: 1, lines: ["直すファイルの数と中身は、", "依頼ごとに違う"] },
];

export const choices: Choice[] = [
  { id: "A", lines: ["指揮役が直す所を分け、", "作業役に配る"] },
  { id: "B", lines: ["分け方を前もって書き、", "並べて同時に呼ぶ"] },
  { id: "C", lines: ["1 回の呼び出しで、", "全部をまとめて頼む"] },
];
