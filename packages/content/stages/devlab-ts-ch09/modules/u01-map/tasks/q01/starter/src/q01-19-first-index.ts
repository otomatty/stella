// 問19 単語ごとに、最初に出てきた位置（0 から数える）の Map を返す
//     例: firstIndex(["a", "b", "a", "c"]) → Map { "a" => 0, "b" => 1, "c" => 3 }
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// repeated(words: readonly string[], min: number): { word: string; first: number; count: number }[]
// firstIndex と出現回数の表を使います。min 回以上出た単語を、多い順に出現回数と初出位置を添えて返します。
// 同数なら初出順です。
// 例 repeated(Object.freeze(["b","a","a","c","b","c","c"]),2) → [{word:"c",first:3,count:3},{word:"b",
//   first:0,count:2},{word:"a",first:1,count:2}]
//
// 復習 問14、問17、問18、07章Q05問19、07章Q08問4

export function firstIndex() {}
