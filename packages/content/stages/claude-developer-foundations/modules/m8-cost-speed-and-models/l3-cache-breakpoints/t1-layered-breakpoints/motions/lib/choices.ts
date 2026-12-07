import type { Choice } from "./kit";

// 1 行は全角 14 字まで (○・✕ に掛けない)。
export const CHOICES: readonly Choice[] = [
  { id: "A", lines: ["質問の末尾に置いたまま、", "質問を短くする"] },
  { id: "B", lines: ["規則の末尾にだけ置く"] },
  { id: "C", lines: ["指示の末尾と、", "規則の末尾に置く"] },
];
