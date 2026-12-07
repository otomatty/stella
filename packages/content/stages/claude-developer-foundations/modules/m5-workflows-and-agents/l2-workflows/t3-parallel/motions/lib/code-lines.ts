export const code = {
  seq: [
    'const answer = await ask("答えを作る", inquiry);',
    'const screen = await ask("不適切か確認", inquiry);',
  ],
  together: [
    "const [answer, screen] = await Promise.all([",
    '  ask("答えを作る", inquiry),',
    '  ask("不適切か確認", inquiry),',
    "]);",
  ],
  vote: [
    "const votes = await Promise.all(",
    "  PROMPTS.map((p) => ask(p, inquiry)),",
    ");",
    "const flagged = votes.some((v) => v.flagged);",
    "if (flagged) return refuse();",
  ],
};
