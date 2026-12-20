// 問20 文字ごとの出てきた回数を Record<string, number> で返す
//     例: countLetters("aab") → { a: 2, b: 1 }
// 引数と戻り値に型注釈を付けます。
// 文字は for-of で順に取り出した1文字ずつを数えます。型 Letter = { char: string; count: number;
// first: number } も export してください。
//
// 追加する関数も同じファイルから export します。
// frequent(texts: readonly string[], options: Partial<{ min: number; limit: number }>): Pick<Letter,
//   "char" | "count">[]
// 各文字列の countLetters の結果を合算し、min 回以上の文字を多い順で最大 limit 件返します。
// 同数なら全入力で先に現れた文字が先です。min の省略は1、limit の省略は全件、0も有効です。
// 最初の位置は結果に含めません。
// 例 frequent(["9a2","a🌸🌸","a"],{min:2}) → [{char:"a",count:3},{char:"🌸",count:2}]
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// countLetters（Record）。関数は function で宣言します。
//
// 復習 問15、問17、問19、07章Q01問17、07章Q02問15、07章Q03問10、07章Q04問12

export function countLetters() {}
