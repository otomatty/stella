// 問19 単語を最初の1文字ごとにまとめた Record<string, string[]> を返す
//     例: groupByInitial(["apple", "avocado", "banana"]) → { a: ["apple", "avocado"], b: ["banana"] }
// 引数と戻り値に型注釈を付けます。
// 先頭は for-of で取り出す1文字とし、空文字はキー "" にまとめます。
//
// 追加する関数も同じファイルから export します。
// initialStats(words: readonly string[], min: number): { initial: string; count: number }[]
// groupByInitial で分けて、件数が min 以上のグループを件数の降順で返します。同数なら単語の初出順です。
// 例 initialStats(["9a","2a","🌸花","🌸木","🌼草"],1) → [{initial:"🌸",count:2},{initial:"9",count:1},
//   {initial:"2",count:1},{initial:"🌼",count:1}]
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// groupByInitial（Record）。関数は function で宣言します。
//
// 復習 問11、問15、問18、07章Q01問11、07章Q02問15、07章Q04問15

export function groupByInitial() {}
