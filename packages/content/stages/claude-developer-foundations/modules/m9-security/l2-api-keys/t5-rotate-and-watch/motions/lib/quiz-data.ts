import type { QuizData } from "./kit";

export const quiz: QuizData = {
  situationLabel: "注文サポートの運用",
  situation: ["本番のキーを、90 日ごとに", "入れ替える手順を決めたい。"],
  choices: [
    { id: "A", lines: ["古いキーを先に無効にし、", "そのあと新しいキーを作る"] },
    { id: "B", lines: ["新しいキーを作って切り替え、", "古いキーを無効にする"] },
    { id: "C", lines: ["同じキーのまま、", "名前だけを変える"] },
  ],
  answer: 1,
};
