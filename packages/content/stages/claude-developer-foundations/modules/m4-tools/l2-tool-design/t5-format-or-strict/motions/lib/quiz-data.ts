import type { Choice } from "./kit";

export const caseLines = [
  "注文サポートが、ツールを呼んだあと、",
  "決まった形の JSON で答えます。",
  "入力も答えも、形が崩れるのを",
  "防ぎたい場面です。",
];
export const choices: readonly Choice[] = [
  { id: "A", lines: ["output_config.format", "だけを指定する"] },
  { id: "B", lines: ["strict と format を、", "同じリクエストに書く"] },
  { id: "C", lines: ["同時には使えないので、", "2 回に分けて送る"] },
];
