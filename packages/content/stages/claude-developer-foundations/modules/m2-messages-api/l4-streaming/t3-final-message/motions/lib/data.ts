import type { Option, QuizLine } from "./kit";

export const lines: QuizLine[] = [
  { text: "長い月次レポートを、ファイルに保存するだけです。" },
  { text: "途中の表示は要りません。" },
];
export const question = "適切な受け取り方は、どれでしょうか。";
export const options: Option[] = [
  { id: "A", lines: ["stream で受け取り、finalMessage で", "まとめた応答を待つ"] },
  { id: "B", lines: ["イベントを 1 つずつ自分で組み立てて、", "ファイルに保存する"] },
  { id: "C", lines: ["max_tokens を大きくして、", "ストリーミングなしで待つ"] },
];
