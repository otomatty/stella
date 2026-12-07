import type { QuizData, QuizExtra } from "./kit";

export const clauses = [
  "第 1 条 返品は注文履歴から",
  "第 2 条 返品は 30 日以内",
  "第 3 条 返送はメールで案内",
];
export const claims = [
  ["返品は、届いてから", "30 日以内です"],
  ["送料は、無料です", ""],
] as const;
export const claimLines = (i: number) => claims[i].filter((line) => line !== "");

export const quiz: QuizData = {
  sceneLabel: "いまの状況",
  scene: ["応答の 1 段落目には、引用があります。", "2 段落目には、引用がありません"],
  extraLabel: "応答のテキストブロック",
  choices: [
    ["両方を表示し、末尾に", "規約の引用を 1 つ添える"],
    ["1 段落目だけを引用つきで表示し、", "2 段落目は決まった返事に替える"],
    ["両方を表示し、次回から", "「正確に」と指示に足す"],
  ],
  answer: 1,
};

export const quizExtra: QuizExtra = {
  kind: "sheet",
  title: "応答",
  rows: [
    "1 段落目  返品は、届いてから 30 日以内です (引用あり)",
    "2 段落目  送料は、無料です (引用なし)",
  ],
  ringRow: 1,
};
