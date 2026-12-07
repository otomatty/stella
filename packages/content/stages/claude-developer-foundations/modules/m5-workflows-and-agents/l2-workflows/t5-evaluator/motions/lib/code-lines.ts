export const code = {
  loop: [
    "let draft = await generate(inquiry);",
    "for (let i = 0; i < 3; i++) {",
    "  const review = await evaluate(draft, CRITERIA);",
    "  if (review.ok) break;",
    "  draft = await revise(draft, review.notes);",
    "}",
  ],
};
