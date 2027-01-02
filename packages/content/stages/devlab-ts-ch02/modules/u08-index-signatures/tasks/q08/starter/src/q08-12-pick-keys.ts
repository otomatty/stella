// 問12 keys に含まれるキーだけを取り出した、新しいオブジェクトを返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// pickKeys
//   引数: record（{ [key: string]: number }）
//   引数: keys（readonly string[]）
//   戻り値: { [key: string]: number }
//     keys で指定した項目を集めた新しい表
//     keys が空か、該当する項目がなければ {}
//   条件:
//     - record に登録されていないキーや、値が undefined の項目は入れない
//     - toString・constructor・__proto__ もほかのキーと同じように扱う
//     - 値が0の項目も残し、同じキーは1件にまとめる
//     - 元の record は変えない
//   補足: キーと値のペアから表を作るには Object.fromEntries が使える
//   例: pickKeys({ a: 1, b: 2, c: 3 }, ["a", "c", "z"]) → { a: 1, c: 3 }
//   例: pickKeys({ a: 0, b: 3 }, ["a", "n", "a"]) → { a: 0 }
//   （図は Web の問題ページにあります）
//
// 復習 問1、問2、問9、02章Q04問9

export function pickKeys() {}
