// 問13 url に body を JSON で POST し、ステータスコードを返す。fetch の2つ目の引数は { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
//     例: postJson(url, { level: "info" }) → 201 で解決する
// fetch と async・await を使ってください。

export const API = "https://api.example.com";

export async function postJson(url: string, body: unknown): Promise<number> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.status;
}

export async function postUntilError(
  url: string,
  bodies: readonly unknown[],
): Promise<{ sent: number; error: number | null }> {
  let sent = 0;
  for (const body of bodies) {
    const status = await postJson(url, body);
    if (status < 200 || status >= 300) {
      return { sent, error: status };
    }
    sent++;
  }
  return { sent, error: null };
}
