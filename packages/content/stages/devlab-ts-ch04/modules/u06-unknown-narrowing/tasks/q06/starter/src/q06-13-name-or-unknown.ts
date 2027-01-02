// 問13 名前を取り出して重複のない一覧を作る
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. nameOrUnknown
//   引数: value（unknown）
//   戻り値: string
//     null 以外のオブジェクトで name が文字列 → name をそのまま返す
//     それ以外 → "不明"
//   条件: name の有無は in で確かめる
//   例: nameOrUnknown({ name: "山田", age: 30 }) → "山田"
//
// 2. names
//   引数: values（readonly unknown[]）
//   戻り値: string[]
//     名前を最初に現れた順に並べた配列。残る名前がなければ []
//   条件:
//     - nameOrUnknown の結果から前後の空白を除く
//     - 空文字、"不明"、2回目以降の同じ名前を除く
//   例: names([null, { name: " 山 " }, { name: "山" }, { name: "不明" }]) → ["山"]
//
// 復習 問5、問9、問12、02章Q05問14、04章Q03問19

export function nameOrUnknown() {}
