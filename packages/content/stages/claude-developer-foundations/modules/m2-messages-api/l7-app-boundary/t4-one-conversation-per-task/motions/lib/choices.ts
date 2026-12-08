import type { Choice } from "./quiz-kit";

export const choices: readonly Choice[] = [
  { id: "A", lines: ["利用者 ID だけで選び、", "両方のタブの発言を送る"] },
  { id: "B", lines: ["利用者 ID と会話 ID で", "選び、末尾に追記する"] },
  { id: "C", lines: ["画面のタブと関係なく、", "直前に使った履歴を選ぶ"] },
];
