import type { Choice } from "./quiz";

export const choices: readonly Choice[] = [
  { id: "A", lines: ["プロジェクトの", ".claude/settings.json に書く"] },
  { id: "B", lines: ["ホームの ~/.claude/", "settings.json に書く"] },
  { id: "C", lines: ["ローカルの", ".claude/settings.local.json", "に書く"] },
];
