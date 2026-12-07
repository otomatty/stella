export const PANE = { x: 24, y: 300, width: 976, fontSize: 30 };
export const blue = "#2563EB";
export const violet = "#8330C7";
export const red = "#E5342B";

export const prompted = ["query({", '  prompt: "注文の記録を調べて。書き換えないで。",', "});"];

export const denyFn = [
  "async function denyEdit() {",
  "  return { hookSpecificOutput: {",
  '    hookEventName: "PreToolUse",',
  '    permissionDecision: "deny",',
  '    permissionDecisionReason: "読み取り専用",',
  "  } };",
  "}",
];

export const registered = [
  "query({",
  '  prompt: "注文の記録を調べてください。",',
  "  options: { hooks: { PreToolUse: [{",
  '    matcher: "Write|Edit",',
  "    hooks: [denyEdit],",
  "  }] } },",
  "});",
];

export const bothHooks = [
  "hooks: {",
  "  PreToolUse: [{ hooks: [denyEdit] }],",
  "  PostToolUse: [{ hooks: [logEdit] }],",
  "}",
];
