import { readFileInRoot } from "./runner/files.js";

async function optionalJson(root: string, file: string): Promise<unknown> {
  try {
    return JSON.parse(new TextDecoder().decode(await readFileInRoot(root, file, 1024 * 1024)));
  } catch (e) {
    if (e && typeof e === "object" && "code" in e && e.code === "ENOENT") return undefined;
    throw e;
  }
}
/** #31 の配布処理と同じ sidecar を読み、実行時にも版を控える。 */
export async function readDistribution(
  root: string,
): Promise<{ taskId: string; contentHash: string } | undefined> {
  const context = await optionalJson(root, ".stella/distribution.json");
  if (context === undefined) return undefined;
  if (
    !context ||
    typeof context !== "object" ||
    !("taskId" in context) ||
    !("contentHash" in context) ||
    typeof context.taskId !== "string" ||
    typeof context.contentHash !== "string" ||
    !/^[a-f0-9]{64}$/.test(context.contentHash)
  )
    throw new Error("配布した課題の記録が不正です。課題を開き直してください");
  return { taskId: context.taskId, contentHash: context.contentHash };
}
export const SUBMIT_AGAIN = "保存して、もう一度「確認して提出」を押してください";
