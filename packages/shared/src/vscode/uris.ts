/**
 * Marketplace では publisher `stella` も拡張名 `stella` も使用中。
 * publisher は `saedgewell`、拡張名は `stella-lms`。
 */
export const VSCODE_EXT_ID = "saedgewell.stella-lms";

export function buildVscodeTaskUri(taskId: string, code?: string, problemId?: string): string {
  const q = new URLSearchParams({ taskId });
  if (problemId) q.set("problem", problemId);
  if (code) q.set("code", code);
  return `vscode://${VSCODE_EXT_ID}/task?${q.toString()}`;
}

export function buildVscodeLinkUri(code: string): string {
  return `vscode://${VSCODE_EXT_ID}/link?code=${encodeURIComponent(code)}`;
}
