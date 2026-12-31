// 問15 チームの担当者名を取り出して並べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. managerName
//   引数: team（{ manager: { name: string } | null }）
//   戻り値: string
//     manager がある → 担当者の名前
//     manager が null → "未定"
//   条件: ?. と ?? を使う
//   例: managerName({ manager: null }) → "未定"
//
// 2. managerList
//   引数: teams（readonly { manager: { name: string } | null }[]）
//   戻り値: string
//     担当者がいる → 名前を入力順に "、" でつないだ文字列
//     担当者がいない → ""
//   条件:
//     - manager が null のチームだけを除く
//     - 名前は managerName で取り出す
//   例:
//     teams: [{ manager: null }, { manager: { name: "未定" } }, { manager: { name: "空" } }]
//     結果: "未定、空"
//   （図は Web の問題ページにあります）
//
// 復習 問7、問11、問14、02章Q02問19、02章Q04問11

export function managerName() {}
