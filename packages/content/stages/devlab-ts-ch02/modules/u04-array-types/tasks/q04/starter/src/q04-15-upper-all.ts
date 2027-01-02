// 問15 単語やチーム内で使う名前の英字を大文字にする
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. upperAll
//   引数: words（readonly string[]）
//   戻り値: string[]
//     各要素の英字を大文字にして元の順に並べた配列
//   補足: map が使える
//   例: upperAll(["a", "Bc"]) → ["A", "BC"]
//   例: upperAll([]) → []
//
// 2. teamLabels
//   引数: users（readonly { name: string; alias?: string }[]）※ alias は別名
//   戻り値: string[]
//     選んだ名前の英字を大文字にして元の順に並べた配列
//     名前が残らなければ []（空の配列も含む）
//   条件:
//     - alias が文字列なら alias、undefined なら name を選ぶ
//     - 選んだ名前の前後の空白を除き、空の文字列は入れない
//     - 大文字にするときは upperAll を使う
//     - 重複する名前もすべて残す
//   例:
//     users: [{ name: "Ada" }, { name: "U", alias: " b " }, { name: "A", alias: "" }, { name: " ada " }]
//     結果: ["ADA", "B", "ADA"]
//   例: teamLabels([{ name: " A ", alias: "  " }]) → []
//
// 復習 問5、問8、問11、01章Q05問9、02章Q02問1

export function upperAll() {}
