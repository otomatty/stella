import type { QuizData, QuizExtra } from "./kit";

export const quiz: QuizData = {
  sceneLabel: "いまの状況",
  scene: ["規約にない質問に、", "Claude が作り話で答えました"],
  extraLabel: "いまの指示",
  choices: [
    ["回答の長さの上限を、", "もっと大きくする"],
    ["規約にないことは、分からないと", "答えてよいと、指示に足す"],
    ["「正確に答えること」と、", "指示の先頭に太く書く"],
  ],
  answer: 1,
};

export const quizExtra: QuizExtra = {
  kind: "code",
  lines: ["system: `", "返品規約を渡します。", "規約の内容で答えてください。", "`,"],
  ringLine: 2,
};
