// 問16 [キー, 値] の配列を、値の大きい順に並べて返す。同じ値なら先に入った順
//     例: sortedByValue(Map { "a" => 1, "b" => 3 }) → [["b", 3], ["a", 1]]
// 引数と戻り値に型注釈を付けます。
// Map の entries() で入れた順に取り出します。
// スプレッド構文で [キー, 値] の配列にします。
//
// 追加する関数も同じファイルから export します。
// podium(scores: Map<string, number>, places: number): { place: number; names: string[]; score: number }[]
// sortedByValue で高得点順にし、異なる得点ごとに上位 places 組を作ります。同点は同じ組で登録順を保ち、
// 組に1から連番を振ります。places は0以上の整数です。
// 例 podium(new Map<string,number>([["b",0],["a",2],["c",2]]),1) → [{place:1,names:["a","c"],score:2}]
//
// 復習 問7、問14、問15、07章Q05問15、07章Q07問12

export function sortedByValue() {}
