// 問14 住所と宛名を2行にまとめる
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. addressText
//   引数: { pref, city, line }（{ pref: string; city: string; line?: string }）※ line は省略すると ""
//   戻り値: string
//     pref、city、line の順につないだ文字列
//   条件: 引数の位置で分割代入し、省略時の値もそこに書く
//   例: addressText({ pref: "東京都", city: "渋谷区" }) → "東京都渋谷区"
//
// 2. mailLabel
//   引数: { name, address }（{ name: string; address: { pref: string; city: string; line?: string } }）
//   引数: honorific?（string）※ 敬称。省略すると "様"。空文字なら敬称を付けない
//   戻り値: string
//     住所と宛名を改行1つでつないだ文字列
//   条件:
//     - 1つ目の引数は引数の位置で分割代入する
//     - 住所は addressText で作る
//     - 宛名は name の前後の空白を除き、後ろに敬称を付ける
//   例:
//     const address = { pref: "東京都", city: "北区" };
//     mailLabel({ name: " 部長 ", address }) → "東京都北区\n部長様"
//
// 復習 問5、問10、問13、05章Q03問3

export function addressText() {}
