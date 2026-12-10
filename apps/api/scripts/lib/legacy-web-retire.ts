/** デプロイ時に旧 URL の Worker だけを削除する。 */
export async function retireLegacyWebWorker(
  accountId: string,
  apiToken: string,
  fetchImpl: typeof fetch = fetch,
): Promise<"deleted" | "absent"> {
  if (!/^[a-f0-9]{32}$/i.test(accountId) || !apiToken.trim())
    throw new Error("Cloudflare account and API token are required");
  const url = `https://api.cloudflare.com/client/v4/accounts/${accountId}/workers/scripts/stella-web`;
  let response: Response;
  try {
    response = await fetchImpl(url, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${apiToken}` },
      signal: AbortSignal.timeout(30_000),
      redirect: "error",
    });
  } catch {
    // リクエストの認証情報を含むことがあるため、fetch の例外は出力しない。
    throw new Error("Legacy web Worker deletion failed (network or timeout)");
  }
  if (response.status === 404) return "absent";
  if (response.status === 204) return "deleted";
  if (response.ok) {
    const data = (await response.json().catch(() => null)) as { success?: boolean } | null;
    if (data?.success === true) return "deleted";
  }
  throw new Error(`Legacy web Worker deletion failed: HTTP ${response.status}`);
}
