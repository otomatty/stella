import type { QuizData, QuizExtra } from "./kit";

export const clauses = [
  "第 1 条 返品は注文履歴から",
  "第 2 条 返品は 30 日以内",
  "第 3 条 返送はメールで案内",
];

export const quiz: QuizData = {
  sceneLabel: "いまの状況",
  scene: ["返品規約は短く、年に 1 度だけ", "更新します。問い合わせは毎日届きます"],
  extraLabel: "資料と使い方",
  choices: [
    ["質問ごとに意味の近い段落を", "探すための索引を新しく作る"],
    ["要点を要約して固定し、", "元の条項が要る質問にも渡す"],
    ["全文をそのまま入れ、", "同じ規約にはプロンプトキャッシュを使う"],
  ],
  answer: 2,
};

export const quizExtra: QuizExtra = {
  kind: "sheet",
  title: "返品規約",
  rows: ["大きさ: 数十ページの短い規約", "更新: 年に 1 度だけ", "使い方: 毎日、同じ規約で答える"],
  ringRow: 2,
};
