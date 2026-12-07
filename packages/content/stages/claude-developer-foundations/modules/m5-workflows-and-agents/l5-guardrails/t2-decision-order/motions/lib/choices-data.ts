import type { Choice } from "./parts";

export const choices: Choice[] = [
  { id: "A", lines: ["拒否ルールで止まり、", "実行されない"] },
  { id: "B", lines: ["フックの許可が先に効き、", "実行される"] },
  { id: "C", lines: ["acceptEdits で承認され、", "実行される"] },
];
