import type { Block, Choice } from "./quiz";

export const blocks: Block[] = [
  {
    title: "いまの処理",
    kind: "card",
    b: 0,
    lines: ["答えの作成と、不適切な依頼の", "確認を、順に呼ぶ"],
  },
  { title: "条件", kind: "card", b: 1, lines: ["確認の結果は、", "答えの作成に使わない"] },
];

export const choices: Choice[] = [
  { id: "A", lines: ["2 つを同時に呼び、", "両方そろってから使う"] },
  { id: "B", lines: ["確認を先に済ませ、", "結果を答えの作成に渡す"] },
  { id: "C", lines: ["答えの作成だけを、", "小さいモデルに替える"] },
];
