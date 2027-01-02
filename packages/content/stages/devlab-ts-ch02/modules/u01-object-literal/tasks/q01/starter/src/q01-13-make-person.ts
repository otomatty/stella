// 問13 名と姓をまとめ、登録するときは空欄がないか確かめる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. makePerson
//   引数: firstName（string）※ 名
//   引数: lastName（string）※ 姓
//   戻り値: { firstName: string; lastName: string }
//     firstName → 引数の firstName
//     lastName → 引数の lastName
//   補足: 型に type で名前を付けてもよい
//   例: makePerson("太郎", "山田") → { firstName: "太郎", lastName: "山田" }
//
// 2. registerPerson
//   引数: first（string）※ 名
//   引数: last（string）※ 姓
//   戻り値: { firstName: string; lastName: string }
//     どちらかが空の文字列 → Error を投げる（メッセージは自由）
//     両方に文字がある → makePerson で作ったオブジェクト
//   条件: 名と姓は、それぞれ前後の空白を除いてから扱う
//   例: registerPerson(" 空 ", " 木下 ") → { firstName: "空", lastName: "木下" }
//   例: registerPerson(" ", "木下") → Error を投げる
//
// 復習 問5、問12、01章Q05問9、01章Q06問12

export function makePerson() {}
