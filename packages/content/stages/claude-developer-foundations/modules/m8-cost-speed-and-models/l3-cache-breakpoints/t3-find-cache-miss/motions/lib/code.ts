// 8 行・半角 51 字まで。
export const LINES = [
  "const res = await client.messages.create({",
  '  system: [{ type: "text",',
  "    text: `今は ${now}。${GUIDE}`,",
  '    cache_control: { type: "ephemeral" } }],',
  "  diagnostics: { previous_message_id: prevId },",
  '  messages: [{ role: "user",',
  "    content: question }],",
  "});",
];
