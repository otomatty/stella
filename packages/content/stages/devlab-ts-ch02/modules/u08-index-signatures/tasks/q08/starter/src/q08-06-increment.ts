// 問6 key の値を1増やした、新しいオブジェクトを返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// increment
//   引数: counts（{ [key: string]: number }）
//   引数: key（string）
//   戻り値: { [key: string]: number }
//     key が登録されている → その値を1増やした新しい表
//     key が登録されていない → key を1で追加した新しい表
//   条件:
//     - 元の counts は変えず、ほかの項目は結果に残す
//     - 負の値もそのまま1増やす
//     - toString・constructor・__proto__ も、表に登録したときだけ元の値を使う
//   補足: 登録の確認には Object.hasOwn が使える
//   例: increment({ a: 1 }, "a") → { a: 2 }
//   例: increment({}, "constructor") → { constructor: 1 }
//
// 復習 問1、問3、02章Q03問4

export function increment() {}
