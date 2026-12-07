import type { Choice } from "./kit";

export const choices: Choice[] = [
  { id: "A", lines: ["一度 Files API に上げ、", "file_id で指す"] },
  { id: "B", lines: ["PDF の文字を人が書き起こし、", "text で送る"] },
  { id: "C", lines: ["質問のたびに PDF を上げ直し、", "file_id で指す"] },
];
export const rows = [
  { text: "質問 1: PDF を base64 で送る" },
  { text: "質問 2: PDF を base64 で送る" },
  { text: "質問 3: PDF を base64 で送る" },
];
