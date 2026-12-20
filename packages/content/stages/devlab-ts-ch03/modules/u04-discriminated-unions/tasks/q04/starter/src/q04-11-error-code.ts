// 問11 error なら code、それ以外は undefined を返す
//     例: errorCode({ type: "error", message: "x", code: 404 }) → 404
// 引数と戻り値に型注釈を付ける。
// 定義済みの Notice 型を使い、type で場合を分ける。
//
// 追加する関数も同じファイルから export します。
// uniqueCodes(notices: readonly Notice[]): number[]
// errorCode が返す値から undefined と重複だけを除き、最初に現れた順に返します。0もコードです。
// 例 uniqueCodes([{type:"error",message:"a",code:0},{type:"warning",level:4,message:"b"},{type:"error",
//   message:"c",code:3},{type:"error",message:"d",code:0}]) → [0,3]
//
// 復習 問8、問9、問10、02章Q05問14、03章Q03問12

export type Notice =
  | { type: "info"; message: string }
  | { type: "warning"; message: string; level: number }
  | { type: "error"; message: string; code: number };

export function errorCode() {}
