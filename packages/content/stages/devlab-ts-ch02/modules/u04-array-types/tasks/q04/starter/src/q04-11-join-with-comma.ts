// 問11 配列の要素をつなぎ、招待済みの人の名前一覧を作る
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. joinWithComma
//   引数: items（readonly string[]）
//   戻り値: string
//     要素を元の順に ", " でつないだ文字列。空の配列なら ""
//   補足: join が使える
//   例: joinWithComma(["a", "b", "c"]) → "a, b, c"
//   例: joinWithComma([]) → ""
//
// 2. guestList
//   引数: users（readonly { name: string; invited: boolean }[]）
//   戻り値: string
//     名前が残る → 入力順に ", " でつないだ文字列
//     名前が残らない → ""（空の配列も含む）
//   条件:
//     - invited が true の人だけを対象にする
//     - 名前の前後の空白を除き、空になった名前は入れない
//     - 名前をつなぐときは joinWithComma を使う
//   例:
//     users: [
//       { name: " 空 ", invited: true },
//       { name: "月", invited: false },
//       { name: " ", invited: true },
//       { name: "星", invited: true },
//     ]
//     結果: "空, 星"
//   例: guestList([{ name: "海", invited: false }]) → ""
//   （図は Web の問題ページにあります）
//
// 復習 問5、問7、問8、01章Q05問9、02章Q01問1

export function joinWithComma() {}
