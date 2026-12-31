// 問20 ログを比べて最も重要なものを選ぶ
// 関数を4つ書く。すべて export し、引数と戻り値に型注釈を付ける。
// LogLevel 型は定義済み。
//
// 1. moreSevere
//   引数: a（LogLevel）
//   引数: b（LogLevel）
//   戻り値: LogLevel
//     重要度が異なる → 高い方
//     重要度が同じ → a
//   条件: levelRank の結果で比べる
//   例: moreSevere("info", "error") → "error"
//
// 2. assertNever
//   引数: value（never）
//   戻り値: never
//     呼ばれたら → Error を投げる（メッセージは自由）
//   例: Reflect.apply(assertNever, undefined, ["x"]) → Error を投げる
//
// 3. levelRank
//   引数: level（LogLevel）
//   戻り値: number
//     "debug" → 0
//     "info" → 1
//     "warn" → 2
//     "error" → 3
//   条件:
//     - function で宣言し、level を switch で分ける
//     - default では level をそのまま assertNever に渡し、その結果を返す
//   例: levelRank("warn") → 2
//
// 4. worstLog
//   引数: entries（readonly unknown[]）
//   戻り値: { level: LogLevel; index: number } | null
//     整えた文字列が LogLevel の候補以外 → "不明なレベル" の Error を投げる
//     候補なし → null
//     それ以外 → 最も重要なレベルと元の位置（0始まり）
//   条件:
//     - 入力順に調べ、文字列以外を飛ばす
//     - 文字列は前後の空白を除き、小文字にする
//     - moreSevere で比べ、重要度が同じなら最初の候補を選ぶ
//     - "error" が見つかっても後続の入力を調べる
//   例: worstLog([null, " info ", "WARN", "warn"]) → { level: "warn", index: 2 }
//
// 復習 問11、問12、問17、04章Q02問20、04章Q03問4、04章Q05問3、04章Q06問1

export type LogLevel = "debug" | "info" | "warn" | "error";

export function moreSevere() {}
