// コードは fontSize 30 で、半角 51 字まで 976px の枠に収まる。
export const PANE = { x: 24, y: 280, width: 976, fontSize: 30 };
export const violet = "#8330C7";
export const blue = "#2563EB";

export const request = [
  "client.beta.messages.create({",
  "  // model・messages などは省略",
  '  mcp_servers: [{ type: "url", name: "orders",',
  '    url: "https://mcp.example.com/sse" }],',
  '  tools: [{ type: "mcp_toolset",',
  '    mcp_server_name: "orders" }],',
  '  betas: ["mcp-client-2025-11-20"],',
  "});",
];

export const response = [
  '{ "type": "mcp_tool_use",',
  '  "server_name": "orders",',
  '  "name": "…" }',
  '{ "type": "mcp_tool_result",',
  '  "is_error": false,',
  '  "content": [{ "type": "text", "text": "…" }] }',
];

export const missing = [
  'mcp_servers: [{ type: "url", name: "orders",',
  '  url: "https://mcp.example.com/sse" }],',
  "tools: [",
  "],",
  'betas: ["mcp-client-2025-11-20"],',
];
export const fixed = {
  2: 'tools: [{ type: "mcp_toolset",',
  3: '  mcp_server_name: "orders" }],',
};

export const choiceLines = [
  ["tools に mcp_toolset を足し、", "同じ名前を指定する"],
  ["system に、サーバーのツールの", "説明をそのまま貼る"],
  ["自分で MCP クライアントを書き、", "リクエストの前につなぐ"],
];
