// コードは fontSize 30 で、半角 51 字まで 976px の枠に収まる。
export const PANE = { x: 24, y: 300, width: 976, fontSize: 30 };
export const violet = "#8330C7";
export const blue = "#2563EB";

export const connector = [
  "mcp_servers: [{",
  '  type: "url",',
  '  name: "delivery",',
  '  url: "https://mcp.example.com/sse",',
  "}],",
];

export const stdio = [
  "mcpServers: { filesystem: {",
  '  command: "npx",',
  '  args: ["-y",',
  '    "@modelcontextprotocol/server-filesystem",',
  '    "/data/stock"],',
  "} },",
  'allowedTools: ["mcp__filesystem__*"],',
];

export const command = ["npx @modelcontextprotocol/server-filesystem"];

export const choiceLines = [
  ["mcpServers に command と", "args を書く"],
  ["コネクターの mcp_servers に", "url を書く"],
  ["mcpServers に、サーバーの", "URL を書く"],
];
