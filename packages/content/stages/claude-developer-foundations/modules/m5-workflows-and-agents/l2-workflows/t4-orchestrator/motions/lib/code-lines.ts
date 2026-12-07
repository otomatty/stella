export const code = {
  orch: [
    "const plan = await orchestrate(request);",
    "const results = await Promise.all(",
    "  plan.subtasks.map((task) => work(task)),",
    ");",
    "return synthesize(results);",
  ],
};
