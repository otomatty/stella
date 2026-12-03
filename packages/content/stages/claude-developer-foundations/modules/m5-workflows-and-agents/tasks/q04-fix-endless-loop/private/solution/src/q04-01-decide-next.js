import { isDeepStrictEqual } from "node:util";

export function decideNext(history, response, limits) {
  if (response.stop_reason === "end_turn") {
    return { status: "completed", reason: null };
  }
  if (response.stop_reason !== "tool_use") {
    return { status: "incomplete", reason: "unexpected-stop" };
  }
  if (history.length + 1 >= limits.maxTurns) {
    return { status: "incomplete", reason: "turn-limit" };
  }

  const requestedCall = response.content.find(
    (block) => block.type === "tool_use",
  );
  let consecutiveFailures = 0;
  for (let index = history.length - 1; index >= 0; index--) {
    const { call, result } = history[index];
    if (
      result.is_error !== true ||
      call.name !== requestedCall.name ||
      !isDeepStrictEqual(call.input, requestedCall.input)
    ) {
      break;
    }
    consecutiveFailures++;
    if (consecutiveFailures >= limits.maxConsecutiveFailures) {
      return { status: "incomplete", reason: "repeated-tool-error" };
    }
  }

  return { status: "continue", reason: null };
}
