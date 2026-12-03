// 問8 型 Endpoint を、ENDPOINTS のすべての値のユニオン型として作る（(typeof ENDPOINTS)[keyof typeof ENDPOINTS]）
//
// 入力: 定義済みの定数 ENDPOINTS（書き換えない）
// 出力: export する型 Endpoint。ENDPOINTS のすべての値のユニオン型（"/api/users" | "/api/rooms"）と同じになる
// 例:
//   const e: Endpoint = "/api/users"  // 代入できる
//   const e: Endpoint = "/api/posts"  // 代入できない
// 条件:
//   - 文字列を手で書き並べず、ENDPOINTS の型から作る
//   - 定義済みの定数は書き換えない

export const ENDPOINTS = { users: "/api/users", rooms: "/api/rooms" } as const;

// ここに型 Endpoint を書く
