export function buildParams(job) {
  return {
    model: "claude-opus-5-5",
    max_tokens: job.effort === "high" ? 8192 : 4096,
    output_config: { effort: job.effort },
    system: "社内報を校閲し、直す箇所と理由を示してください。",
    messages: [{ role: "user", content: job.text }],
  };
}

export function readResult(response) {
  const text = response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("");
  const status =
    response.stop_reason === "end_turn" ? "complete" : "incomplete";
  return { status, text };
}
