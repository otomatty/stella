import type { Option, QuizLine } from "./kit";

export const EVENTS = [
  "content_block_start",
  "content_block_delta",
  "content_block_stop",
  "message_delta",
  "message_stop",
] as const;

export const lines: QuizLine[] = [
  { text: "注文サポートは、発送案内の下書きを、受信しながら見せています。" },
  { text: "運用では、最後まで書き終えた下書きだけを保存します。" },
];
export const question = "保存するかどうかは、どこで決めればよいでしょうか。";
export const options: Option[] = [
  { id: "A", lines: ["最初の content_block_stop で、", "文が終わって見える下書きを保存する"] },
  {
    id: "B",
    lines: ["message_stop まで読み、控えた stop_reason が", "end_turn の下書きだけを保存する"],
  },
  { id: "C", lines: ["message_stop が届いた下書きは、", "理由に関係なくすべて保存する"] },
];
