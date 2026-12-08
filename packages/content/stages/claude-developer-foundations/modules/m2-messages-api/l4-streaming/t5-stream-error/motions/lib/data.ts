import type { Option, QuizLine } from "./kit";

export const lines: QuizLine[] = [
  { text: "R17: HTTP 200 → 本文「売場は混雑しています」→ message_stop", mono: true },
  { text: "R24: HTTP 200 → error (overloaded_error)", mono: true },
];
export const question = "API が混み合ったと分かる判定は、どれでしょうか。";
export const options: Option[] = [
  { id: "A", lines: ["本文に「混雑」という言葉があれば、", "混雑による中断とする"] },
  { id: "B", lines: ["HTTP が 529 のときだけ、", "混雑による中断とする"] },
  { id: "C", lines: ["error イベントの error.type が", "overloaded_error なら混雑とする"] },
];

export const ERROR_EVENT = [
  "event: error",
  "data: {",
  '  "type": "error",',
  '  "error": {',
  '    "type": "overloaded_error",',
  '    "message": "Overloaded"',
  "  }",
  "}",
];
