import type { Choice } from "./kit";

export const choices: readonly Choice[] = [
  { id: "A", lines: ["Claude Opus 5.5 から始め、", "そのまま本番に出す"], tag: "性能を優先" },
  {
    id: "B",
    lines: ["Claude Haiku 5.5 から始め、", "評価で足りなければ上げる"],
    tag: "速度と費用",
  },
  { id: "C", lines: ["料金表で最も安いモデルを選び、", "評価はしない"], tag: "評価なし" },
];
