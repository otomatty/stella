import type { Choice } from "./kit";

export const choices: Choice[] = [
  { id: "A", lines: ["PDF を base64 にして、", "document ブロックに入れる"] },
  { id: "B", lines: ["Files API に上げて、", "file_id をそのまま使う"] },
  { id: "C", lines: ["PDF を公開して、", "url で指す"] },
];
export const rows = [
  { text: "PDF の渡し方: file_id", mono: false },
  { text: "移行先: bedrock-runtime", mono: false },
];
