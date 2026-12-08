import type { QuizData, QuizExtra } from "./kit";

export const quiz: QuizData = {
  sceneLabel: "いまの状況",
  scene: ["PDF を 2 冊送りました。", "返品規約は、送った 2 冊目です"],
  extraLabel: "応答の引用",
  choices: [
    ["文書番号 1 の、", "5 ページ目だけ"],
    ["文書番号 1 の、", "5 ページから 6 ページ目まで"],
    ["文書番号 0 の、", "5 ページ目"],
  ],
  answer: 0,
};

export const quizExtra: QuizExtra = {
  kind: "code",
  lines: [
    '"type": "page_location",',
    '"document_index": 1,',
    '"start_page_number": 5,',
    '"end_page_number": 6',
  ],
  ringLine: 1,
};
