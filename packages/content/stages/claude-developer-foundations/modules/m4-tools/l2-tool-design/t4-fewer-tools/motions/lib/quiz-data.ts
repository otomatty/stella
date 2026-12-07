import type { Choice } from "./kit";

export const caseLines = [
  "返品の受付に、一覧の取得・注文の取得・",
  "返品の作成の 3 つのツールを渡しています。",
  "一覧から似た注文を選び間違える失敗が続きます。",
];
export const choices: readonly Choice[] = [
  { id: "A", lines: ["注文番号の例を説明に足し、", "3 つは残す"] },
  { id: "B", lines: ["3 つのツールの名前を、", "短い名前に変える"] },
  { id: "C", lines: ["注文番号を受け取り、", "受付までを 1 つにまとめる"] },
];
