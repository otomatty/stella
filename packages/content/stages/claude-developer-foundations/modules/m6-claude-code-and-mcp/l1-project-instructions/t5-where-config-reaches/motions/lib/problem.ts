import type { Choice } from "./quiz";

export const choices: readonly Choice[] = [
  { id: "A", lines: ["ホームの設定に、", "そのまま置いておく"] },
  { id: "B", lines: ["ローカルの", ".claude/settings.local.json", "に書き足す"] },
  { id: "C", lines: [".claude/settings.json に", "書いてリポジトリに入れる"] },
];
