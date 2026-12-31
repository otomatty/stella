// 問10 ログの先頭に重要度を付ける
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// LogLevel 型と assertNever は定義済み。
//
// 1. levelPrefix
//   引数: level（LogLevel）
//   戻り値: string
//     "debug" → "[DEBUG]"
//     "info" → "[INFO]"
//     "warn" → "[WARN]"
//     "error" → "[ERROR]"
//   条件:
//     - function で宣言し、level を switch で分ける
//     - default では level をそのまま assertNever に渡し、その結果を返す
//   例: levelPrefix("info") → "[INFO]"
//
// 2. logText
//   引数: level（LogLevel）
//   引数: message（string）
//   戻り値: string
//     前後の空白を除くと空 → levelPrefix の結果だけ
//     それ以外 → levelPrefix の結果と整えた文を半角スペースでつないだ文字列
//   例: logText("warn", " 注意 ") → "[WARN] 注意"
//   例: logText("info", " ") → "[INFO]"
//
// 復習 問8、問9、01章Q05問9、04章Q02問4

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type LogLevel = "debug" | "info" | "warn" | "error";

export function levelPrefix() {}
