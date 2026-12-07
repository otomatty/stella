export const words = [
  "system: `問い合わせを、注文番号と用件の一行にする。`,",
  'messages: [{ role: "user", content: inquiry }],',
];
export const withExamples = [
  "system: `問い合わせを、注文番号と用件の一行にする。",
  "  <examples>",
  "    <example>注文 BK-42: 返品の相談</example>",
  "    <example>注文 BK-17: 届け先の変更</example>",
  "    <example>注文 BK-08: 領収書の再発行</example>",
  "  </examples>`,",
  'messages: [{ role: "user", content: inquiry }],',
];
