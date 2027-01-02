// 問9 ログの重要度を数値に変える
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// LogLevel 型と assertNever は定義済み。
//
// levelValue
//   引数: level（LogLevel）
//   戻り値: number
//     "debug" → 0
//     "info" → 1
//     "warn" → 2
//     "error" → 3
//   条件:
//     - function で宣言し、level を switch で分ける
//     - default では level をそのまま assertNever に渡し、その結果を返す
//   例: levelValue("warn") → 2
//
// 復習 問2、問4、04章Q02問20

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type LogLevel = "debug" | "info" | "warn" | "error";

export function levelValue() {}
