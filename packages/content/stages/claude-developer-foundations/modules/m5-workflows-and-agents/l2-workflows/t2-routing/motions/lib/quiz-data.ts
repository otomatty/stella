import type { Block, Choice } from "./quiz";

export const blocks: Block[] = [
  {
    title: "いまの処理",
    kind: "card",
    b: 0,
    lines: ["すべての問い合わせを、", "強いモデルで答える"],
  },
  {
    title: "運用の記録",
    kind: "card",
    b: 1,
    lines: ["簡単な質問が大半で、", "費用が高くなっている"],
  },
];

export const choices: Choice[] = [
  { id: "A", lines: ["簡単な質問を見分け、", "小さいモデルへ回す"] },
  { id: "B", lines: ["すべての問い合わせを、", "小さいモデルに替える"] },
  { id: "C", lines: ["max_tokens を下げて、", "答えを短くする"] },
];
