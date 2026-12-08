import type { Option, QuizLine } from "./kit";

export const lines: QuizLine[] = [
  { text: "注文サポートは、返品の手順を長い文章で返します。" },
  { text: "利用者には、書き終わる前から読み始めてほしいとします。" },
];
export const question = "適切な受け取り方は、どれでしょうか。";
export const options: Option[] = [
  { id: "A", lines: ["応答が全部できるまで待ってから、", "まとめて画面に出す"] },
  { id: "B", lines: ["stream で受け取り、届いた文字を", "そのたびに画面へ足す"] },
  { id: "C", lines: ["全部できるまで待ち、", "画面の更新だけを速くする"] },
];
