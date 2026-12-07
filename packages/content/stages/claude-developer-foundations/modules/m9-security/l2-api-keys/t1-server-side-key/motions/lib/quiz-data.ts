import type { QuizData } from "./kit";

export const badCode = [
  "const client = new Anthropic({",
  '  apiKey: "sk-ant-...",',
  "  dangerouslyAllowBrowser: true,",
  "});",
];

export const quiz: QuizData = {
  situationLabel: "注文サポートの画面",
  situation: ["画面のコードに、キーが入っています。", "配る前に、直したいと考えています。"],
  codeLabel: "いまの画面のコード",
  code: badCode,
  codeFont: 28,
  frameLine: 1,
  choices: [
    { id: "A", lines: ["画面は自分のサーバーへ送り、", "サーバーのキーで呼ぶ"] },
    { id: "B", lines: ["キーを毎月、新しいものに", "入れ替えて画面に置く"] },
    { id: "C", lines: ["キーを何か所かに分けて書き、", "読みにくくする"] },
  ],
  answer: 0,
};
