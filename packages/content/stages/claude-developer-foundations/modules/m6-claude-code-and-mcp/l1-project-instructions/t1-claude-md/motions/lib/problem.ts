import type { Choice } from "./quiz";

export const choices: readonly Choice[] = [
  { id: "A", lines: ["テストを", "きちんと行う"] },
  { id: "B", lines: ["コミットの前に", "npm test を走らせる"] },
  { id: "C", lines: ["品質を大切にして", "作業する"] },
];
