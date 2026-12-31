// 問題
// 数値の読み取りに使う型を1つ、関数を4つ書く。すべて export する。
// 成功と失敗を値で返し、例外は使わない。
//
// 1. 型 ParseResult
//   ok が true → value（number）
//   ok が false → error（string）
//
// 2. parseNumber
//   引数: text（string）
//   戻り値: ParseResult
//     前後の空白を除くと空、または有限の数に変換できない → 失敗
//     それ以外 → 変換した数を value に入れた成功（0 や負の小数も含む）
//   条件:
//     - 数値に変換する前に、前後の空白を除く
//     - 失敗の error は "数値ではありません: " に元の text をつなぐ
//   補足: 変換には Number、有限かどうかの確認には Number.isFinite が使える
//   例: parseNumber(" 42 ") → { ok: true, value: 42 }
//   例: parseNumber("12px") → { ok: false, error: "数値ではありません: 12px" }
//
// 3. unwrapOr
//   引数: result（ParseResult）
//   引数: fallback（number）※ 失敗時に使う数値
//   戻り値: number
//     ok が true → value
//     ok が false → fallback
//   例: unwrapOr({ ok: false, error: "x" }, 0) → 0
//
// 4. sumValid
//   引数: results（readonly ParseResult[]）
//   戻り値: number
//     成功した結果の value の合計。成功がなければ 0
//   例: sumValid([{ ok: true, value: 3 }, { ok: false, error: "x" }]) → 3
//
// 5. importNumbers
//   引数: lines（readonly string[]）
//   引数: mode（"strict" | "skip"）※ 読み取れない行の扱い
//   戻り値: ParseResult
//     "strict" で失敗がある → 入力順で最初の失敗
//     "skip" で成功が1つもない → { ok: false, error: "数値なし" }
//     それ以外 → 読み取れた値の合計を入れた成功
//   条件:
//     - parseNumber で読み取り、合計は sumValid で求める
//     - "skip" では失敗を飛ばし、0 も成功として扱う
//     - "strict" で lines が空なら合計は 0
//   例: importNumbers([" 2 ", "?", "3", "x"], "skip") → { ok: true, value: 5 }
//   例: importNumbers(["2", "?", "x"], "strict") → { ok: false, error: "数値ではありません: ?" }
//   （図は Web の問題ページにあります）
//
// 復習 問8、問13、問20、03章Q01問15、03章Q03問8、03章Q04問16

export type ParseResult = unknown;

export function parseNumber() {}

export function unwrapOr() {}

export function sumValid() {}
