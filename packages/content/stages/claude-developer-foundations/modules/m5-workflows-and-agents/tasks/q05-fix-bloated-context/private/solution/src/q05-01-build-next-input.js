export function buildNextInput(history, notes, budget) {
  const preparedHistory = history.map((entry) => {
    if (entry.kind !== "tool-result") return entry;
    return {
      ...entry,
      rows: entry.rows.map(({ orderId, orderedOn, status }) => ({
        orderId,
        orderedOn,
        status,
      })),
      tokens: entry.selectedTokens,
    };
  });

  let estimatedTokens = preparedHistory.reduce(
    (sum, entry) => sum + entry.tokens,
    notes.tokens,
  );
  const nextHistory = preparedHistory.filter((entry) => {
    if (estimatedTokens <= budget || entry.kind !== "message") return true;
    estimatedTokens -= entry.tokens;
    return false;
  });

  return { notes, history: nextHistory, estimatedTokens };
}
