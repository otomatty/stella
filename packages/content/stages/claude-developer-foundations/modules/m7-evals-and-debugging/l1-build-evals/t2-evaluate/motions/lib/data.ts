// コードは fontSize 34 で、半角 44 字まで 976px の枠に収まる。
export const PANE = { x: 24, y: 280, width: 976, fontSize: 34 };
export const caseLines = [
  "{",
  '  "id": "R01",',
  '  "input": "届いて 3 日です。返品できますか",',
  '  "key_phrase": "14 日"',
  "}",
];
export const QUESTION = "評価のセットの作り方は？";
export const choices = [
  { id: "A", lines: ["本番に近い問い合わせを 40 件集め、", "例外も入れて自動で採点する"] },
  { id: "B", lines: ["担当者が気に入った 5 件を、", "人が丁寧に採点する"] },
  { id: "C", lines: ["モデルの評判を調べて、", "評価のセットは作らない"] },
];
