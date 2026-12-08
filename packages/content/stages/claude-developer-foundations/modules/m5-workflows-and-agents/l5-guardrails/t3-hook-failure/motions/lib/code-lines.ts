export const PANE = { x: 24, y: 330, width: 976, fontSize: 30 };
export const blue = "#2563EB";
export const violet = "#8330C7";
export const red = "#E5342B";

export const registered = [
  "query({ prompt, options: { hooks: {",
  "  PreToolUse: [{",
  '    matcher: "Edit",',
  "    hooks: [checkApproval],",
  "  }],",
  "} } });",
];

export const blocked = [
  "query({ prompt, options: { hooks: {",
  "  PreToolUse: [{",
  '    matcher: "Edit",',
  "    hooks: [checkApproval],",
  '    onFailure: "block",',
  "  }],",
  "} } });",
];

export const swallowed = [
  "async function checkApproval(input) {",
  "  try { return await verify(input); }",
  "  catch { return {}; }",
  "}",
];
