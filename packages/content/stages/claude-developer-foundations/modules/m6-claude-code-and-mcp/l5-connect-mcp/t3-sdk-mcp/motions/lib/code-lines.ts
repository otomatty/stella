// コードは fontSize 30 で、半角 51 字まで 976px の枠に収まる。
export const PANE = { x: 24, y: 300, width: 976, fontSize: 30 };
export const violet = "#8330C7";
export const blue = "#2563EB";

export const options = [
  "options: {",
  "  mcpServers: { orders: {",
  '    type: "http",',
  '    url: "https://mcp.example.com/mcp",',
  "  } },",
  "  // 許可の指定がありません",
  "}",
];
export const allow = '  allowedTools: ["mcp__orders__*"],';

export const short = [
  "mcpServers: { orders: {",
  '  type: "http",',
  '  url: "https://mcp.example.com/mcp",',
  "} },",
  "// 許可の指定がありません",
];
export const shortAllow = 'allowedTools: ["mcp__orders__*"],';

export const choiceLines = [
  ["allowedTools に", "mcp__orders__* を足す"],
  ["permissionMode を", "bypassPermissions にする"],
  ["プロンプトで、ツールを", "使うように強く頼む"],
];
