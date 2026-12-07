import type { Choice } from "./kit";

// 1 行は全角 14 字まで (○・✕ に掛けない)。
export const CHOICES: readonly Choice[] = [
  { id: "A", lines: ["15 番に置いたままにする"] },
  { id: "B", lines: ["20 番の最後の", "ブロックに置く"] },
  { id: "C", lines: ["履歴を要約して短くし、", "末尾に置く"] },
];
