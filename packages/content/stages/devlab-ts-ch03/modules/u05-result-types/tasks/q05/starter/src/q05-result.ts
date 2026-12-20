// 問題
// 文字列を数値に変換する処理を、例外を使わずに「成功」と「失敗」を値で返す形で書いてください。
//
// 1. 型 ParseResult を、次の2つのユニオン型として定義して export する
//    - 成功: ok が true、value（数値）
//    - 失敗: ok が false、error（文字列）
//
// 2. parseNumber(text)
//    前後の空白を取り除いて数値に変換する。変換できれば成功を返す。
//    空の文字列、または有限の数値にならないときは、失敗を返す。error は "数値ではありません: <text>"
//    例: parseNumber(" 42 ") → { ok: true, value: 42 }
//        parseNumber("abc")  → { ok: false, error: "数値ではありません: abc" }
//    ヒント: Number(…)、Number.isFinite
//
// 3. unwrapOr(result, fallback)
//    成功なら value を、失敗なら fallback を返す
//
// 4. sumValid(results)
//    成功したものの value だけを合計する。引数は readonly ParseResult[]
//
// 追加する関数も同じファイルから export します。
// importNumbers(lines: readonly string[], mode: "strict" | "skip"): ParseResult
// parseNumber を使い、strict なら最初の失敗を返します。skip は読み取れない入力を無視し、
// 成功が1つもないときだけ「数値なし」で失敗とします。ほかは sumValid の合計で成功。空の strict は合計0です。
// 例 importNumbers([" 2 ","?","3","x"],"skip") → {ok:true,value:5}
//
// 復習 問8、問13、問20、03章Q01問15、03章Q03問8、03章Q04問16

export type ParseResult = unknown;

export function parseNumber() {}

export function unwrapOr() {}

export function sumValid() {}
