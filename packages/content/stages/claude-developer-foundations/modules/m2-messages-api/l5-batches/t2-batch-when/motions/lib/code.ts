// コードは fontSize 30 で、半角 51 字まで 976px の枠に収まる (最長 46 字)。
export const PANE = { x: 24, y: 330, width: 976, fontSize: 30 };
export const code = [
  "const requests = tickets.map((t) => ({",
  // biome-ignore lint/suspicious/noTemplateCurlyInString: 表示するコードの文字列
  "  custom_id: `ticket-${t.id}`,",
  "  params: {",
  "    model, max_tokens: 256, messages: t.messages,",
  "  },",
  "}));",
  "await batches.create({ requests });",
];
