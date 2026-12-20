// 問10 error なら true。warning は level が 3 以上なら true。info は false
//     例: isSerious({ type: "warning", message: "x", level: 3 }) → true
// 引数と戻り値に型注釈を付ける。
// 定義済みの Notice 型を使い、type で場合を分ける。
//
// 追加する関数も同じファイルから export します。
// attention(notices: readonly Notice[]): string[]
// isSerious を使い、重要なお知らせだけから本文の前後の空白を取り除いて元の順で返します。
// 例 attention([{type:"warning",level:2,message:"軽"},{type:"error",code:0,message:" 重大 "},
//   {type:"warning",level:3,message:"中"}]) → ["重大","中"]
//
// 復習 問7、問9、03章Q01問12、03章Q02問17

export type Notice =
  | { type: "info"; message: string }
  | { type: "warning"; message: string; level: number }
  | { type: "error"; message: string; code: number };

export function isSerious() {}
