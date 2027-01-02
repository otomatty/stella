// 問3 信号の次の色を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Signal 型と assertNever は定義済み。
//
// nextSignal
//   引数: signal（Signal）
//   戻り値: Signal
//     "green" → "yellow"
//     "yellow" → "red"
//     "red" → "green"
//   条件:
//     - function で宣言し、signal を switch で分ける
//     - default では signal をそのまま assertNever に渡し、その結果を返す
//   例: nextSignal("yellow") → "red"
//
// 復習 問1、問2、04章Q02問17

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Signal = "red" | "yellow" | "green";

export function nextSignal() {}
