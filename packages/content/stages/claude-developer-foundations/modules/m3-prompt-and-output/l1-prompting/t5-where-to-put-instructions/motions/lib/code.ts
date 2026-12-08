export const lines = [
  "system: `あなたは書店の注文サポートです。",
  "  返品は、到着後七日以内に受け付けます。",
  "  注文メモ: 特装本は十四日以内。`,",
  "messages: [{",
  '  role: "user",',
  "  content: question,",
  "}],",
];
export const fixedMemo = "  メモにない内容は、担当者に確認します。`,";
// biome-ignore lint/suspicious/noTemplateCurlyInString: 見本のコードの文字列
export const withMemo = "  content: `<document>${memo}</document>${question}`,";
