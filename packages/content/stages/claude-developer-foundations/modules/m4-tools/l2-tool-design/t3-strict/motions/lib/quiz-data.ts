import type { Choice } from "./kit";

export const caseLines = [
  "get_order_status は、order_id が文字列で",
  "届く前提です。input_schema は正しいのに、",
  "数が届いて、処理が止まりました。",
];
export const choices: readonly Choice[] = [
  { id: "A", lines: ["定義に strict: true を", "足す"] },
  { id: "B", lines: ["description に「文字列で", "渡す」と書き足す"] },
  { id: "C", lines: ["tool_choice を any にして、", "必ず呼ばせる"] },
];
