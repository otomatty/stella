/**
 * 応答の usage から、キャッシュの効き方を読み取る。
 * @param {{ input_tokens: number, cache_creation_input_tokens?: number | null, cache_read_input_tokens?: number | null }} usage
 * @returns {{ totalInput: number, read: number, written: number, uncached: number, status: "hit" | "write" | "none" }}
 */
export function readCacheUsage(usage) {
  const read = usage.cache_read_input_tokens ?? 0;
  const written = usage.cache_creation_input_tokens ?? 0;
  const uncached = usage.input_tokens;
  return {
    totalInput: read + written + uncached,
    read,
    written,
    uncached,
    status: statusOf(read, written),
  };
}

function statusOf(read, written) {
  if (read > 0) return "hit";
  if (written > 0) return "write";
  return "none";
}
