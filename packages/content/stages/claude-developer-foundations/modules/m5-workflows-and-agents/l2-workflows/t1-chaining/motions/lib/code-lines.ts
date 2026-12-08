export const code = {
  oneShot: [
    "const reply = await client.messages.create({",
    '  model: "claude-opus-5-5",',
    "  max_tokens: 1024,",
    '  messages: [{ role: "user", content: task }],',
    "});",
  ],
  chain: [
    'const outline = await ask("構成を作る", inquiry);',
    'if (!outline.includes("返品期限")) {',
    '  throw new Error("構成が足りません");',
    "}",
    'const draft = await ask("本文を書く", outline);',
  ],
};
