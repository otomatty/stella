import type { Choice } from "./parts";

export const choices: Choice[] = [
  { id: "A", lines: ["PreToolUse に、Edit を", "拒否するフックを登録する"] },
  { id: "B", lines: ["PostToolUse の記録に、", "Edit を足して知らせる"] },
  { id: "C", lines: ["prompt に、書き換えないでと", "もう一度書く"] },
];
