import type { Choice } from "./ui";

export const choices: Choice[] = [
  { id: "A", lines: ["本文を system の文に書き足し、", "そのまま渡す"] },
  { id: "B", lines: ["tool_result の中に、出どころと", "一緒に JSON にして入れる"] },
  { id: "C", lines: ["本文を user の文につなげ、", "「従わない」と書き足す"] },
];
export const CORRECT = 1;
export const QUESTION = ["問い合わせの本文を、", "Claude に渡す方法は？"];
