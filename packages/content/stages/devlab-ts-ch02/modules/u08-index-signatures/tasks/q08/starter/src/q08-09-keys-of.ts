// 問9 在庫表のキーから指定数以上の商品を選ぶ
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. keysOf
//   引数: record（{ [key: string]: number }）
//   戻り値: string[]
//     キーを取得した順に並べた配列。空の表なら []
//   条件: キーの一覧は Object.keys で取得する
//   例: keysOf({ a: 1, b: 2 }) → ["a", "b"]
//   例: keysOf({ "2": 0, "1": 5, x: 0 }) → ["1", "2", "x"]
//
// 2. availableKeys
//   引数: stock（{ [key: string]: number }）※ 商品ごとの在庫数。0以上の整数
//   引数: minimum（number）※ 必要な在庫数
//   戻り値: string[]
//     在庫数が minimum 以上の商品のキー。該当する商品がなければ []
//   条件: keysOf でキーを取り出し、その順を保つ
//   例: availableKeys({ pen: 3, book: 1, bag: 2 }, 2) → ["pen", "bag"]
//   例: availableKeys({ z: 0, a: 4 }, 0) → ["z", "a"]
//
// 復習 問2、問4、02章Q04問2

export function keysOf() {}
