// コードは fontSize 26 で、半角 59 字まで 976px の枠に収まる。
export const PANE = { x: 24, y: 330, width: 976, fontSize: 26 };

export const failing = [
  'while (res.stop_reason === "tool_use") {',
  "  const results = await runTools(res.content);",
  "",
  "  history.add(res, results);",
  "  res = await askClaude(history);",
  "}",
];
export const stopLine = "  if (sameErrorTwice(results)) return askUser();";
export const limitedHead = 'while (res.stop_reason === "tool_use" && n++ < LIMIT) {';
