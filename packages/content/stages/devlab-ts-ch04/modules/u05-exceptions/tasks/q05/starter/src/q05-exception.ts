// 問題
// 年齢を読み取り、運賃を集計する関数を5つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. parseAge
//   引数: input（string）
//   戻り値: number
//     0〜150 の整数に変換できる → 変換した年齢
//     空欄か変換できない入力 → "年齢として読めません: <input>" の Error を投げる
//   条件:
//     - 前後の空白を除いてから読み取る
//     - <input> には空白を除く前の input を入れる
//   補足: 例外は throw new Error("メッセージ") で投げる
//   例: parseAge(" 0 ") → 0
//   例: parseAge("") → Error "年齢として読めません: " を投げる
//
// 2. safeParseAge
//   引数: input（string）
//   戻り値: number | null
//     読み取れる → parseAge の結果
//     例外が出る → null
//   条件: parseAge の呼び出しを try-catch で囲む
//   例: safeParseAge("abc") → null
//
// 3. errorMessage
//   引数: error（unknown）※ catch で受け取った値
//   戻り値: string
//     Error の仲間 → message
//     文字列 → その文字列
//     それ以外 → "不明なエラー"
//   条件: instanceof Error と typeof error === "string" で確かめる
//   例: errorMessage(new RangeError("範囲外です")) → "範囲外です"
//
// 4. parseAges
//   引数: inputs（readonly string[]）
//   戻り値: { ages: number[]; errors: string[] }
//     ages → 読み取れた年齢
//     errors → 読み取れなかったときのメッセージ
//   条件:
//     - 各入力の parseAge を try-catch で囲み、例外には errorMessage を使う
//     - 両方の配列を入力順に並べ、該当する値がなければ [] にする
//   例: parseAges(["abc", " 5 "]) → { ages: [5], errors: ["年齢として読めません: abc"] }
//
// 5. fareReport
//   引数: inputs（readonly string[]）
//   引数: weekend（boolean）※ 週末なら true
//   戻り値: { total: number; errors: string[] }
//     total → 読み取れた年齢の運賃の合計。読めた年齢がなければ 0
//     errors → parseAges のエラーメッセージを元の順に並べた配列
//   条件:
//     - parseAges で読み取る
//     - 運賃は 6歳未満が0円、6歳から12歳が120円、12歳より上が240円
//     - 週末は半額
//   例:
//     inputs: ["0", "x", "12", "13", "151"]
//     weekend: true
//     結果: { total: 180, errors: ["年齢として読めません: x", "年齢として読めません: 151"] }
//
// 復習 問13、問14、問20、04章Q01問8、04章Q02問12、04章Q03問15、04章Q04問18

export function parseAge() {}

export function safeParseAge() {}

export function errorMessage() {}

export function parseAges() {}
