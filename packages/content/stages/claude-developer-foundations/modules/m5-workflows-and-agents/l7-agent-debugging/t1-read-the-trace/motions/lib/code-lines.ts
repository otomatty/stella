// コードは fontSize 26 で、半角 59 字まで 976px の枠に収まる (最長 58 字)。
export const PANE = { x: 24, y: 330, width: 976, fontSize: 26 };

export const request = [
  '{ "role": "assistant", "content": [',
  '  { "type": "tool_use", "id": "toolu_01" },',
  '  { "type": "tool_use", "id": "toolu_02" } ] }',
  '{ "role": "user", "content": [',
  '  { "type": "tool_result", "tool_use_id": "toolu_01" }',
  "] }",
];
export const toolResult2 = '  { "type": "tool_result", "tool_use_id": "toolu_02" } ] }';
export const toolResult1Comma = '  { "type": "tool_result", "tool_use_id": "toolu_01" },';
