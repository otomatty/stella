// コードは fontSize 30 で、半角 51 字まで 976px の枠に収まる (最長 41 字)。
export const PANE = { x: 24, y: 330, width: 976, fontSize: 30 };

export const noSystem = [
  "const res = await client.messages.create({",
  "  messages: [",
  '    { role: "user", content: draft },',
  "  ],",
  "});",
];

export const withSystem = [
  "const res = await client.messages.create({",
  '  system: "返品の連絡文は、先頭に注文番号を書く",',
  "  messages: [",
  '    { role: "user", content: draft },',
  "  ],",
  "});",
];
export const RULE = ["返品の連絡文は、", "先頭に注文番号を書く"];
export const OUT = ["注文番号 A-1024 の", "返品の件です"];
