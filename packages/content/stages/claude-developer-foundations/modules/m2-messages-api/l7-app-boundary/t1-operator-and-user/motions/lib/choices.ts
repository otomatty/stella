import type { Choice } from "./quiz-kit";

export const choices: readonly Choice[] = [
  { id: "A", lines: ["方針を system に書き、", "頼みは user で送る"] },
  { id: "B", lines: ["方針を頼みの先頭に", "つなぎ、user で送る"] },
  { id: "C", lines: ["方針を assistant の", "発言として履歴に入れる"] },
];
