import type { Choice } from "./kit";

export const caseLines = [
  "注文サポートの Claude が、調べずに、",
  "推測で答えています。モデルは Sonnet 5.5 です。",
];
export const choices: readonly Choice[] = [
  { id: "A", lines: ["tool_choice を any にして、", "必ず呼ばせる"] },
  { id: "B", lines: ["auto のままにして、", "調べてから答える指示を書く"] },
  { id: "C", lines: ["tool_choice を none にして、", "推測を禁じる"] },
];
