// コードは fontSize 28 で、半角 55 字まで 976px の枠に収まる (最長 53 字)。
export const PANE = { x: 24, y: 300, width: 976, fontSize: 28 };
export const blue = "#2563EB";
export const violet = "#8330C7";
export const red = "#E5342B";

export const before = [
  "try {",
  "  const response = await client.messages.create(req);",
  "  showAnswer(response.content);",
  "} catch (error) {",
  "  showError(error);",
  "}",
];

export const after = [
  "try {",
  "  const response = await client.messages.create(req);",
  '  if (response.stop_reason === "refusal") {',
  "    return showRefusal();",
  "  }",
  "  showAnswer(response.content);",
  "} catch (error) {",
  "  showError(error);",
];
export const amber = "#F59E0B";

export const refusalJson = [
  "{",
  '  "content": [],',
  '  "stop_reason": "refusal",',
  '  "stop_details": {',
  '    "type": "refusal",',
  '    "explanation": "…"',
  "  }",
  "}",
];
