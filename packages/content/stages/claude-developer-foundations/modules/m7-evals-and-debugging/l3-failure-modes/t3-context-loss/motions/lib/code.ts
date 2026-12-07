export const LINES = [
  "const summary = await compact(history);",
  "history = [",
  "",
  '  { role: "user", content: question },',
  "];",
];
export const FIX = '  { role: "assistant", content: summary.content },';
export const PANE = { x: 30, y: 260, width: 1100, fontSize: 34 };
