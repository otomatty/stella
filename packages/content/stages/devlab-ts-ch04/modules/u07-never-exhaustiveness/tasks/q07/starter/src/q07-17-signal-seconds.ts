// 問17 制限時間内に収まる信号の数を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Signal 型と assertNever は定義済み。
//
// 1. signalSeconds
//   引数: signal（Signal）
//   戻り値: number
//     "green" → 30
//     "yellow" → 3
//     "red" → 27
//   条件:
//     - function で宣言し、signal を switch で分ける
//     - default では signal をそのまま assertNever に渡し、その結果を返す
//   例: signalSeconds("yellow") → 3
//
// 2. signalLimit
//   引数: signals（readonly Signal[]）
//   引数: seconds（number）※ 上限の秒数
//   戻り値: number
//     合計が上限を超える直前までの個数。1つも入らなければ 0
//   条件:
//     - signalSeconds で求めた秒数を先頭から足す
//     - 上限に一致する信号まで数え、最初に超えたら後続は数えない
//   例: signalLimit(["green", "yellow", "red"], 33) → 2
//   例: signalLimit([], 1) → 0
//
// 復習 問7、問9、問15、04章Q01問16、04章Q03問15、04章Q04問11

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Signal = "red" | "yellow" | "green";

export function signalSeconds() {}
