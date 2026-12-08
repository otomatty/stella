import type { Option, QuizLine } from "./kit";

export const EVENT_JSON = [
  "{",
  '  "type": "content_block_delta",',
  '  "index": 0,',
  '  "delta": {',
  '    "type": "text_delta",',
  '    "text": "返品の"',
  "  }",
  "}",
];

// ストリームの受信順 (event: の行)。
export const ORDER_LINES = [
  "event: message_start",
  "event: content_block_start",
  "event: content_block_delta",
  "event: content_block_delta",
  "event: content_block_stop",
];
export const TAIL_LINES = [...ORDER_LINES, "event: message_delta", "event: message_stop"];
// 3 行目の ping は途中に混ざる。
export const EVENT_LINES = [
  "event: message_start",
  "event: content_block_start",
  "event: content_block_delta",
  "event: ping",
  "event: content_block_delta",
  "event: content_block_stop",
  "event: message_delta",
  "event: message_stop",
];

export const lines: QuizLine[] = [
  { text: "ストリームで、いくつものイベントが届いています。" },
  { text: "画面に足したいのは、本文の続きの文字です。" },
];
export const question = "その文字は、どのイベントのどこにあるでしょうか。";
export const options: Option[] = [
  { id: "A", lines: ["content_block_delta の", "delta.text"] },
  { id: "B", lines: ["message_delta の", "delta.stop_reason"] },
  { id: "C", lines: ["ping の", "data"] },
];
