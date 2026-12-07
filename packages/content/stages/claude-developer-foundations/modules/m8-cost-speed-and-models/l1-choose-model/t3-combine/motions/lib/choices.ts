import type { Choice } from "./kit";

export const choices: readonly Choice[] = [
  { id: "A", lines: ["Claude Opus 5.5 が計画し、", "Haiku 5.5 に作業を配る"], tag: "配る形" },
  { id: "B", lines: ["全件を Claude Opus 5.5 に任せ、", "effort は変えない"], tag: "費用がかさむ" },
  {
    id: "C",
    lines: ["Claude Haiku 5.5 が進め、", "難しい判断だけ Opus 5.5 に聞く"],
    tag: "助言を求める",
  },
];
