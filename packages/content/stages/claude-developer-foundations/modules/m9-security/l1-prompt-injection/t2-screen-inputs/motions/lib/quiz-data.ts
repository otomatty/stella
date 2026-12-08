import type { Choice } from "./ui";

export const choices: Choice[] = [
  { id: "A", lines: ["「問題あり」と判定された", "入力"] },
  { id: "B", lines: ["小さいモデルの呼び出しが、", 'stop_reason: "refusal"', "で止まった入力"] },
  { id: "C", lines: ["「問題なし」と判定された", "入力"] },
];
export const CORRECT = 2;
export const QUESTION = ["本処理に渡してよい", "入力は？"];
