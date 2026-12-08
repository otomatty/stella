// コードは fontSize 32 で、半角 48 字まで 976px の枠に収まる。
export const PANE = { x: 24, y: 300, width: 976, fontSize: 32 };
export const records = [
  '{ "id": "R1", "human": true, "judge": true }',
  '{ "id": "R2", "human": true, "judge": false }',
  '{ "id": "R3", "human": true, "judge": true }',
  '{ "id": "R4", "human": false, "judge": true }',
  '{ "id": "R5", "human": true, "judge": true }',
];
export const human = [true, true, true, false, true];
export const judge = [true, false, true, true, true];
// 採点器の指示 (fontSize 34 で半角 44 字まで)
export const PANE2 = { x: 24, y: 300, width: 976, fontSize: 34 };
export const rubricBefore = [
  "rubric:",
  "  返品できるか判定する。",
  "  (逃げ道なし)",
  "  答えは correct か incorrect。",
];
export const rubricAfter = [
  "rubric:",
  "  規約の期限と一致するか判定する。",
  "  根拠が足りなければ Unknown と答える。",
  "  答えは correct か incorrect か Unknown。",
];
export const QUESTION = "採点器を採用する前の確かめ方は？";
export const choices = [
  { id: "A", lines: ["人と採点器の通した件数を、", "全体で比べる"] },
  { id: "B", lines: ["同じ回答の判定を id で照合し、", "誤合格の数を数える"] },
  { id: "C", lines: ["採点器にもう一度採点させ、", "前回の判定と一致するか見る"] },
];
