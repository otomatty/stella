// 問20 ENDPOINTS から URL を返す。引数の型は keyof typeof ENDPOINTS
//     例: endpointOf("rooms") → "/api/rooms"
// 定義済みの定数は書き換えません。
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// planRequests(names: readonly string[], send: (url: ReturnType<typeof endpointOf>) => boolean): {
//   sent: string[]; failed: string[]; invalid: string[] }
// 前後の空白を除いたキーが ENDPOINTS にあるときだけ endpointOf で URL を作ります。
// 各 URL の初出時に1回だけ send し、真なら sent、偽なら failed に入れます。
// 無効な入力は元の文字列を毎回 invalid に記録します。各配列は入力順です。
// 元の関数は function で宣言し、指定された値から typeof を使って直接型を作ります。
//
// 復習 問8、問17、問19、05章Q09問4、05章Q02問9、05章Q07問4

export const ENDPOINTS = { users: "/api/users", rooms: "/api/rooms" } as const;

export function endpointOf() {}
