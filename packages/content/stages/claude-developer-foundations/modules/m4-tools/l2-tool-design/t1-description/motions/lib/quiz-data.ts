import type { Choice } from "./kit";

export const caseLines = [
  "注文サポートの get_order_status は、",
  "description が「注文を調べる」だけです。",
  "送料や返品の問い合わせでも呼ばれ、",
  "何が返るのか分からず、入力も不足します。",
];
export const choices: readonly Choice[] = [
  { id: "A", lines: ["何を返し、いつ使うかを", "description に書き足す"] },
  { id: "B", lines: ["ツールの名前を、", "さらに短い名前にする"] },
  { id: "C", lines: ["description をさらに短くし、", "名前だけで選ばせる"] },
];
