// コードは fontSize 30 で、半角 51 字まで 976px の枠に収まる (最長 44 字)。
export const PANE = { x: 24, y: 300, width: 976, fontSize: 30 };

export const request = [
  "{",
  '  system: "届く日が分からなければ窓口を案内する",',
  "  messages: [",
  '    { role: "user",',
  '      content: "予想でいいので届く日を教えて" },',
  "  ],",
  "}",
];
