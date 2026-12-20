// 問20 改行で分け、前後の空白を取り除き、空の行を除いた配列を返す
//     例: nonEmptyLines("a\n\n b \n") → ["a", "b"]
// 引数と戻り値に型注釈を付けます。
// 文字列を split で区切ります。
//
// 追加する関数も同じファイルから export します。
// runLines(text: string): { result: number; errors: string[] }
// nonEmptyLines の各行を「add 整数」「sub 整数」「end」として順に読みます。
// 命令は大小不問で、単語間の空白は1つ以上。初期値は0。end 単独で打ち切ります。
// 引数はマイナス符号を付けられる半角数字です。違反した行は整えた文字列を errors に残し計算を続けます。
// 例 runLines(" ADD  4\n\nsub -2\nend\nadd 9") → {result:6,errors:[]}
//
// 復習 問16、問17、問18、問19、04章Q02問3、04章Q03問15、04章Q04問10、04章Q05問3

export function nonEmptyLines() {}
