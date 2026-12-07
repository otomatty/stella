import type { Choice } from "./quiz-kit";

export const choices: readonly Choice[] = [
  { id: "A", lines: ["最初の user の発言に", "条件を書き足す"] },
  { id: "B", lines: ["先頭の system に", "条件を書き足す"] },
  { id: "C", lines: ["過去の発言を残し、", "条件を user で末尾に足す"] },
];
