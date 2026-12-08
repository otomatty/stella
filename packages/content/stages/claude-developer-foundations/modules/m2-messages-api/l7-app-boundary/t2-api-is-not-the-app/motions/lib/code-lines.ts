// コードは fontSize 30 で、半角 51 字まで 976px の枠に収まる (最長 49 字)。
export const PANE = { x: 24, y: 300, width: 976, fontSize: 30 };

export const sent = [
  "{",
  "  messages: [",
  '    { role: "user",',
  '      content: "いつもの形式で" },',
  "  ],",
  "}",
];

export const fixed = [
  "{",
  '  system: "見出しは担当者と期限にする",',
  "  messages: [",
  '    { role: "user",',
  '      content: "A-1024 再発送。田中、12/10 まで" },',
  "  ],",
  "}",
];

export const MEMO = ["A-1024 再発送", "担当者: 田中", "期限: 12/10"];
