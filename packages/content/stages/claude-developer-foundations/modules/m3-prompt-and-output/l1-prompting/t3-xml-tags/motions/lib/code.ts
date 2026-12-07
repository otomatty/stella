// biome-ignore lint/suspicious/noTemplateCurlyInString: 見本のコードの文字列
export const plain = ["const prompt = `${policy}", "規約だけを根拠に答えてください。`;"];
export const tagged = [
  "const prompt = `<document>",
  // biome-ignore lint/suspicious/noTemplateCurlyInString: 見本のコードの文字列
  "${policy}",
  "</document>",
  "<instructions>",
  "  規約だけを根拠に答えてください。",
  "</instructions>`;",
];
export const policyLines = ["返品の規約", "返品する場合は、次の手順で申請してください。"];
export const orderLine = "規約だけを根拠に答えてください。";
