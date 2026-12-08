import type { QuizData, QuizExtra } from "./kit";

export const quiz: QuizData = {
  sceneLabel: "いまの状況",
  scene: ["長い手引きから答えさせたら、", "手引きにない決まりが混ざりました"],
  extraLabel: "いまの頼み方",
  choices: [
    ["答えの最後に、", "「以上です」と書かせる"],
    ["答えを、できるだけ", "短くまとめさせる"],
    ["先に関係する箇所を抜き出させ、", "その引用だけをもとに答えさせる"],
  ],
  answer: 2,
};

export const quizExtra: QuizExtra = {
  kind: "code",
  lines: ["手引きを渡します。", "質問に答えてください。"],
  ringLine: 1,
};
