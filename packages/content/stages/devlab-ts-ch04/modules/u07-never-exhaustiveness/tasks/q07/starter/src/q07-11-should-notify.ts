// 問11 通知が必要なログの位置を集める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// LogLevel 型と assertNever は定義済み。
//
// 1. shouldNotify
//   引数: level（LogLevel）
//   戻り値: boolean
//     "warn" か "error" → true
//     "debug" か "info" → false
//   条件:
//     - function で宣言し、level を switch で分ける
//     - default では level をそのまま assertNever に渡し、その結果を返す
//   例: shouldNotify("warn") → true
//
// 2. notifyIndices
//   引数: levels（readonly LogLevel[]）
//   戻り値: number[]
//     shouldNotify が true になる要素の位置（0始まり）。なければ []
//   条件: 入力順に並べる
//   例: notifyIndices(["info", "warn", "debug", "error"]) → [1, 3]
//
// 復習 問4、問9、問10、04章Q01問5、04章Q03問11

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type LogLevel = "debug" | "info" | "warn" | "error";

export function shouldNotify() {}
