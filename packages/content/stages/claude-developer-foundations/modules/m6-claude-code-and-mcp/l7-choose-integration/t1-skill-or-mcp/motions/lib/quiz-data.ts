import type { Choice } from "./kit";

export const choices: readonly Choice[] = [
  { id: "A", lines: ["基準は Skill に書き、", "在庫数は MCP で取る"] },
  { id: "B", lines: ["基準も在庫数の一覧も、", "Skill の本文に書く"] },
  { id: "C", lines: ["基準は MCP でつなぎ、", "在庫数は Skill に書く"] },
];
