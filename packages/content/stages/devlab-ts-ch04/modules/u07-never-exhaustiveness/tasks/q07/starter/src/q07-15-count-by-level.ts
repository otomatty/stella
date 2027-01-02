// 問15 ログの件数を重要度ごとに数える
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// LogLevel 型と assertNever は定義済み。
//
// countByLevel
//   引数: levels（readonly LogLevel[]）
//   戻り値: { debug: number; info: number; warn: number; error: number }
//     debug → "debug" の件数
//     info → "info" の件数
//     warn → "warn" の件数
//     error → "error" の件数
//   条件:
//     - function で宣言し、各要素の level を switch で分けて数える
//     - default では level をそのまま assertNever に渡す
//     - 1件もない重要度は 0 にする。空の配列ならすべて 0
//   例: countByLevel(["info", "warn", "info"]) → { debug: 0, info: 2, warn: 1, error: 0 }
//
// 復習 問9、問10、問11、04章Q02問20、04章Q03問2

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type LogLevel = "debug" | "info" | "warn" | "error";

export function countByLevel() {}
