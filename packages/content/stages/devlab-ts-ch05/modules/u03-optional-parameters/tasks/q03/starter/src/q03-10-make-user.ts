// 問10 名前と年齢から利用者のデータを作る
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. makeUser
//   引数: name（string）
//   引数: age?（number）
//   戻り値: { name: string; age?: number }
//     name → 渡された名前
//     age → 渡された年齢。省略時はプロパティ自体を作らない
//   条件: 省略は ?? か === undefined で調べ、age に 0 を渡したらそのまま入れる
//   例: makeUser("山田") → { name: "山田" }
//
// 2. addUser
//   引数: users（{ name: string; age?: number }[]）
//   引数: name（string）
//   引数: age?（number）
//   戻り値: boolean
//     名前の前後の空白を除くと空になる → 追加せず false
//     それ以外 → users の末尾に1人を追加して true
//   条件:
//     - 空白を除いた名前と age を makeUser に渡す
//     - age が省略された人には age プロパティを作らない
//   例:
//     const users: { name: string; age?: number }[] = [];
//     addUser(users, " ") → false
//     addUser(users, " 月 ", 0) → true
//     users → [{ name: "月", age: 0 }]
//
// 復習 問3、問9、05章Q01問17、05章Q02問4

export function makeUser() {}
