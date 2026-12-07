import type { Choice } from "./ui";

export const choices: Choice[] = [
  { id: "A", lines: ["allowedTools に Write を", "書き足す"] },
  { id: "B", lines: ["disallowedTools に Write を", "書く"] },
  { id: "C", lines: ["permissionMode を", "bypassPermissions にする"] },
];
export const CORRECT = 1;
export const QUESTION = ["Write を Claude から", "見えなくする設定は？"];
