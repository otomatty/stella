import type { Block, Choice } from "./quiz";

export const blocks: Block[] = [
  { title: "試す返信", kind: "card", b: 0, lines: ["お詫びの返信を、", "評価役で直させる"] },
  {
    title: "試した結果",
    kind: "card",
    b: 1,
    lines: ["担当者ごとに、望ましい", "書き方が分かれた"],
  },
];

export const choices: Choice[] = [
  { id: "A", lines: ["評価役は足さず、", "先に基準をそろえる"] },
  { id: "B", lines: ["評価役を足し、", "高得点まで繰り返す"] },
  { id: "C", lines: ["回数の上限を外して、", "何度でも直させる"] },
];
