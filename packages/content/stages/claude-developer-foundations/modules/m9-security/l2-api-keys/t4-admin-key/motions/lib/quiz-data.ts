import type { QuizData } from "./kit";

export const quiz: QuizData = {
  situationLabel: "注文サポートの運用",
  situation: ["キーの一覧を調べる処理と、", "要約をする処理を動かしたい。"],
  choices: [
    { id: "A", lines: ["要約のサーバーにも、", "Admin キーを渡す"] },
    { id: "B", lines: ["一覧は Admin キー、", "要約は Developer API キー"] },
    { id: "C", lines: ["要約も一覧も、", "Admin キーで動かす"] },
  ],
  answer: 1,
};
