// 問題
// 小さな電卓の関数を4つ export し、このファイルの中だけで使う関数を3つ書く。
// Command 型（op で演算を見分ける）と RunResult 型（ok で成功・失敗を見分ける）は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. errorMessage
//   引数: error（unknown）
//   戻り値: string
//     Error → message
//     文字列 → その文字列
//     それ以外 → "不明なエラー"
//   条件: export は不要。run の catch で使う
//   例: errorMessage(new Error("失敗")) → "失敗"
//
// 2. toNumber
//   引数: value（unknown）
//   戻り値: number | null
//     有限の数値 → その数値
//     前後の空白を除いて空でなく、有限の数に変換できる文字列 → 変換した数値
//     それ以外 → null
//   条件:
//     - export は不要。parseCommand の数値の読み取りに使う
//     - Number で変換し、Number.isFinite で有限か確かめる
//   例: toNumber(" -2.5 ") → -2.5
//   例: toNumber(" ") → null
//
// 3. assertNever
//   引数: value（never）
//   戻り値: never
//     呼ばれたら → Error を投げる（メッセージは自由）
//   条件: export は不要。execute の switch の default で使う
//   補足: case の書き忘れが型エラーになる
//   例: assertNever("x" as never) → Error を投げる
//
// 4. parseCommand
//   引数: text（string）※ "add 3 5" のようなコマンド
//   戻り値: Command
//     3つに区切れない → "書き方が正しくありません: <text>" の Error を投げる
//     1つ目が "add"、"sub"、"mul"、"div" 以外
//       → "知らない計算です: <1つ目>" の Error を投げる
//     2つ目か3つ目が有限の数値でない
//       → "数値ではありません: <その文字列>" の Error を投げる
//     op → 1つ目の単語
//     a → 2つ目の数値
//     b → 3つ目の数値
//   条件:
//     - 前後の空白を除き、1つ以上の空白を区切りに split する
//     - 上から順に確かめる。2つ目と3つ目は toNumber で読み取る
//     - エラーの文面には元の text、1つ目の単語、失敗した数値欄のいずれかを入れる
//   例: parseCommand("  div   10  -2.5 ") → { op: "div", a: 10, b: -2.5 }
//   例: parseCommand("add 3 Infinity") → Error "数値ではありません: Infinity" を投げる
//
// 5. execute
//   引数: command（Command）
//   戻り値: number
//     "add" → a + b
//     "sub" → a - b
//     "mul" → a × b
//     "div" で b が 0 → "0で割ることはできません" の Error を投げる
//     "div" で b が 0 以外 → a ÷ b
//   条件:
//     - switch で op ごとに分ける
//     - default では op をそのまま assertNever に渡し、その結果を返す
//   例: execute({ op: "div", a: 10, b: 4 }) → 2.5
//   例: execute({ op: "div", a: 1, b: 0 }) → Error "0で割ることはできません" を投げる
//
// 6. run
//   引数: text（string）
//   戻り値: RunResult
//     成功 → ok が true、value に計算結果
//     失敗 → ok が false、error にエラーメッセージ
//   条件: try-catch を使い、parseCommand、execute の順に呼ぶ
//   例: run("mul 4 5") → { ok: true, value: 20 }
//   例: run("div 1 0") → { ok: false, error: "0で割ることはできません" }
//
// 7. runAll
//   引数: lines（readonly string[]）
//   戻り値: string[]
//     成功 → "add 3 5 = 8" の形で、元の行の前後の空白を除いて結果を添える
//     失敗 → "エラー: メッセージ" の形で、error の文面を添える
//   条件: 1行ずつ run して入力順に並べる。失敗の後も次の行へ進む
//   例:
//     lines: [" add 3 5 ", "sub 1 x", "div 9 3"]
//     結果: ["add 3 5 = 8", "エラー: 数値ではありません: x", "div 9 3 = 3"]
//
// 復習 問16、問17、問19、04章Q02問3、04章Q05問2、04章Q06問20、04章Q07問18

function errorMessage() {}

function toNumber() {}

function assertNever() {}

export type Command = { op: "add" | "sub" | "mul" | "div"; a: number; b: number };

export type RunResult = { ok: true; value: number } | { ok: false; error: string };

export function parseCommand() {}

export function execute() {}

export function run() {}

export function runAll() {}
