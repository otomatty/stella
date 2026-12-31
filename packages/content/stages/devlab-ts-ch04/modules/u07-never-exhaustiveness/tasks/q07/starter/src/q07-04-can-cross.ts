// 問4 信号を渡れるか調べる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Signal 型と assertNever は定義済み。
//
// canCross
//   引数: signal（Signal）
//   戻り値: boolean
//     "green" → true
//     "yellow" か "red" → false
//   条件:
//     - function で宣言し、signal を switch で分ける
//     - default では signal をそのまま assertNever に渡し、その結果を返す
//   例: canCross("green") → true
//
// 復習 問1、問3、04章Q01問7

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Signal = "red" | "yellow" | "green";

export function canCross() {}
