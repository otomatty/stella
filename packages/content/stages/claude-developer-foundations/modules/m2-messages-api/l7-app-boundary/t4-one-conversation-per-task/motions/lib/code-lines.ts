// コードは fontSize 30 で、半角 51 字まで 976px の枠に収まる (最長 43 字)。
export const PANE = { x: 24, y: 330, width: 976, fontSize: 30 };

export const byUser = [
  "const history = load(userId);",
  'history.push({ role: "user", content: text });',
  "const res = await client.messages.create({",
  "  system, messages: history,",
  "});",
];
export const BY_CONV = "const history = load(userId, convId);";
