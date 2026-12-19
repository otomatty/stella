// 問20 ENDPOINTS から URL を返す。引数の型は keyof typeof ENDPOINTS
//     例: endpointOf("rooms") → "/api/rooms"
// 定義済みの定数は書き換えません。
// 引数と戻り値に型注釈を付けます。

export const ENDPOINTS = { users: "/api/users", rooms: "/api/rooms" } as const;

export function endpointOf(name: keyof typeof ENDPOINTS): string {
  return ENDPOINTS[name];
}

export function planRequests(
  names: readonly string[],
  send: (url: ReturnType<typeof endpointOf>) => boolean,
): { sent: string[]; failed: string[]; invalid: string[] } {
  const sent: string[] = [];
  const failed: string[] = [];
  const invalid: string[] = [];
  const seen: string[] = [];
  for (const raw of names) {
    const name = raw.trim();
    if (name !== "users" && name !== "rooms") {
      invalid.push(raw);
      continue;
    }
    const url = endpointOf(name);
    if (seen.includes(url)) {
      continue;
    }
    seen.push(url);
    if (send(url)) {
      sent.push(url);
    } else {
      failed.push(url);
    }
  }
  return { sent, failed, invalid };
}
