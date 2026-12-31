// 問18 数値と記号の並びを調べ、正しい式を文字列にする
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Token
//   type が "number" → value（number）
//   type が "plus" → ほかのプロパティなし
//   type が "minus" → ほかのプロパティなし
//   条件: type と | で、type プロパティで見分けられるユニオン型を書く
//
// 2. tokenText
//   引数: token（Token）
//   戻り値: string
//     type が "number" → value を文字列にしたもの
//     type が "plus" → "+"
//     type が "minus" → "-"
//   例: tokenText({ type: "plus" }) → "+"
//
// 3. expression
//   引数: tokens（readonly Token[]）
//   戻り値: string | null
//     数値と演算子が交互に並び、最初と最後が数値 → 式の文字列
//     数値1個だけ → その数値の文字列
//     空の配列、数値同士か演算子同士が連続、先頭か末尾が演算子 → null
//   条件: 有効な式は tokenText の結果を半角スペースでつなぐ
//   例:
//     tokens: [{ type: "number", value: 0 }, { type: "minus" }, { type: "number", value: 2 }]
//     結果: "0 - 2"
//   （図は Web の問題ページにあります）
//
// 復習 問6、問9、問11、03章Q01問3、03章Q03問18

// ここから下に書く
