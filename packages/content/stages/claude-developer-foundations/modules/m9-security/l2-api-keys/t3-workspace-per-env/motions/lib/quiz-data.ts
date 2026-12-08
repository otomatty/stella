import type { QuizData } from "./kit";

export const quiz: QuizData = {
  situationLabel: "注文サポートの運用",
  situation: ["開発で、使用量が急に増えました。", "開発だけ低い上限にして、分けて見たい。"],
  choices: [
    { id: "A", lines: ["同じワークスペースで、", "キーの名前だけ分ける"] },
    { id: "B", lines: ["開発用のワークスペースを", "作り、低い上限を付ける"] },
    { id: "C", lines: ["本番のワークスペースの", "上限を、低くする"] },
  ],
  answer: 1,
};
