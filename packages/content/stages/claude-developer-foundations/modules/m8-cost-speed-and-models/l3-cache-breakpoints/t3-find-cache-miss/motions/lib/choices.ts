import type { Choice } from "./kit";

// 1 行は全角 14 字まで (○・✕ に掛けない)。
export const CHOICES: readonly Choice[] = [
  { id: "A", lines: ["受付 ID を、区切りの", "後ろの質問側に移す"] },
  { id: "B", lines: ["質問を毎回同じ文に", "そろえる"] },
  { id: "C", lines: ["区切りを質問の", "末尾に移す"] },
];
