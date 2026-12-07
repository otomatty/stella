// コードは fontSize 30 で、半角 51 字まで 976px の枠に収まる (最長 43 字)。
export const PANE = { x: 24, y: 280, width: 976, fontSize: 30 };

export const append = [
  "const history = load(userId, convId);",
  'history.push({ role: "user", content: text });',
  "const res = await client.messages.create({",
  "  system, messages: history,",
  "});",
  "history.push({",
  '  role: "assistant", content: res.content,',
  "});",
];

export const lookup = [
  "const history = load(userId, convId);",
  "const fileId = files[userId][attachNo];",
];
