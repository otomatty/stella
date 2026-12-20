// 問19 index 番目（0から数える）の文字を返す。範囲外なら空の文字列（charAt を使う）
// 引数: text（string）、index（number。0 から数える位置）
// 出力: index 番目の 1 文字（string）。index が範囲外のときは空の文字列。charAt を使う
// 例:
//   charAtOrEmpty("abc", 1) → "b"
//   charAtOrEmpty("abc", 5) → ""
// 条件: 引数にも戻り値にも型注釈を付ける。引数の型は (string, number)、
// 戻り値の型は string になる（undefined を返さない）。
//
// 追加する関数も同じファイルから export します。
// maskedId(text: string): string
// 前後の空白を除き、3文字未満なら「短すぎます」。それ以外は charAtOrEmpty で両端の文字を取得し、
// 間を元と同じ文字数の * にします。入力は英数字と空白です。
// 例 maskedId("  Abcd9  ") → "A***9"
//
// 復習 問3、問4、問15、01章Q02問4、01章Q03問20

export function charAtOrEmpty() {}
