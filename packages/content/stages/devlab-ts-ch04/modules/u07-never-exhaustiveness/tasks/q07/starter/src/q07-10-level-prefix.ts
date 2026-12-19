// 問10 "[DEBUG]"、"[INFO]"、"[WARN]"、"[ERROR]" を返す
//     例: levelPrefix("info") → "[INFO]"
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
//
// 追加する関数も同じファイルから export します。
// logText(level: LogLevel, message: string): string
// levelPrefix と、前後の空白を取ったメッセージを空白でつなぎます。空欄なら接頭辞だけです。
// 例　logText("warn"," 注意 ") → "[WARN] 注意"
// levelPrefix は function で宣言し、switch の default で判定対象の変数をそのまま assertNever に渡してください。
//
// 復習　問8、問9、01章Q05問9、04章Q02問4

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type LogLevel = "debug" | "info" | "warn" | "error";

export function levelPrefix() {}
