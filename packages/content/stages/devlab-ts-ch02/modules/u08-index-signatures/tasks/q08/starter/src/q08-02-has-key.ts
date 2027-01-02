// 問2 key があれば true
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// hasKey
//   引数: record（{ [key: string]: string }）
//   引数: key（string）
//   戻り値: boolean
//     key が表にあり、値が undefined でない → true（空の文字列も含む）
//     それ以外 → false
//   条件: toString・constructor・__proto__ も、表に登録したときだけ使う
//   補足: 登録の確認には Object.hasOwn が使える
//   例: hasKey({ a: "x" }, "a") → true
//   例: hasKey({ toString: "" }, "toString") → true
//
// 復習 問1、02章Q02問2

export function hasKey() {}
