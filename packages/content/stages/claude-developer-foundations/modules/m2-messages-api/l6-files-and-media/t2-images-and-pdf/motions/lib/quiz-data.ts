import type { Choice } from "./kit";

export const choices: Choice[] = [
  { id: "A", lines: ["image に base64 の写真、", "document に url の PDF"] },
  { id: "B", lines: ["document に base64 の写真、", "image に url の PDF"] },
  { id: "C", lines: ["どちらも text ブロックに、", "中身か URL を書く"] },
];
export const rows = [{ text: "写真: base64 のデータ" }, { text: "納品書の PDF: 公開の URL" }];
