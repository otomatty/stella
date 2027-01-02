// 問16 利用者の形を確かめ、下限に達した人の年齢を表示する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// User 型は定義済み。
//
// 1. assertUser
//   引数: value（unknown）
//   戻り値: asserts value is User
//     null でないオブジェクトで、name が文字列、age が数値 → 何も返さない
//     それ以外 → "User ではありません" の Error を投げる
//   例: assertUser({}) → Error "User ではありません" を投げる
//
// 2. adultLabel
//   引数: value（unknown）
//   引数: min?（number）※ 年齢の下限。省略すると 18
//   戻り値: string | null
//     年齢が min 未満 → null
//     それ以外 → 名前と年齢をつないだ "空（18歳）" の形
//   条件:
//     - 先に assertUser を呼び、不正な入力なら元の Error を伝える
//     - 名前の前後の空白を除く。min に渡された 0 もそのまま使う
//   例: adultLabel({ name: " 空 ", age: 18 }) → "空（18歳）"
//   例: adultLabel({ name: "海", age: 0 }, 0) → "海（0歳）"
//
// 復習 問7、問14、問15、05章Q01問17、05章Q02問16、05章Q03問19

export type User = { name: string; age: number };

export function assertUser() {}
