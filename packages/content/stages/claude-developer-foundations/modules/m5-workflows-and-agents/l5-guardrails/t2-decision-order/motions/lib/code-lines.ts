export const PANE = { x: 24, y: 330, width: 976, fontSize: 30 };
export const blue = "#2563EB";
export const violet = "#8330C7";
export const red = "#E5342B";

export const options = [
  "const options = {",
  "  hooks: { PreToolUse: [{ hooks: [approve] }] },",
  '  disallowedTools: ["Bash(rm *)"],',
  '  allowedTools: ["Read"],',
  "  canUseTool: askOperator,",
  "};",
];

export const optionsTop = [
  "const options = {",
  "  hooks: { PreToolUse: [{ hooks: [approve] }] },",
  '  disallowedTools: ["Bash(rm *)"],',
  "};",
];
