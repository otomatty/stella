// 問20 ポート番号をまとめて読み取り、失敗した行を記録する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. requireText
//   引数: text（string）
//   戻り値: string
//     前後の空白を除くと空 → "空です" の Error を投げる
//     それ以外 → 前後の空白を除いた文字列
//   補足: 例外は throw new Error("メッセージ") で投げる
//   例: requireText("  a ") → "a"
//   例: requireText(" ") → Error "空です" を投げる
//
// 2. portBatch
//   引数: lines（readonly string[]）※ JSON を1件ずつ書いた行の配列
//   引数: log（string[]）※ 処理した行の記録
//   戻り値: { ports: number[]; errors: string[] }
//     ports → 1〜65535 の整数として読めた port を入力順に並べた配列
//     errors → 失敗した行を "1行目: 空です" の形にして入力順に並べた配列
//     成功や失敗が1件もなければ、該当する配列は []
//   条件:
//     - function で宣言し、try-catch と finally を使う
//     - 各行を requireText で整えてから JSON として読む
//     - 数値の port がなければ "portなし" の Error を投げる
//     - 数値の port が 1〜65535 の整数でなければ RangeError を投げる（メッセージは自由）
//     - catch では Error の名前を switch で分ける
//     - "SyntaxError" の case は "JSON不正"、"RangeError" の case は "範囲外"
//     - default は受け取った Error の message を使う
//     - 失敗を記録したあとも後続の行を処理する
//     - finally で log の末尾に行番号（1始まりの文字列）を毎行1回足す
//     - log にすでに入っている記録は残す
//   例:
//     lines: [" ", '{"port":80}', "{"]
//     log: []
//     結果: { ports: [80], errors: ["1行目: 空です", "3行目: JSON不正"] }
//
// 復習 問10、問16、問17、04章Q01問5、04章Q02問4、04章Q03問11、04章Q04問10

export function requireText() {}
