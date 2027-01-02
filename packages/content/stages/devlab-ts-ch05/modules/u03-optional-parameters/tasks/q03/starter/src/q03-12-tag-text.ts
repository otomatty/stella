// 問12 名前と色をタグの形に整える
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. tagText
//   引数: name（string）
//   引数: color?（string）
//   戻り値: string
//     color を省略した → "<メモ>" の形
//     color を渡した → "<重要:red>" の形。空文字でもコロンを付ける
//   条件: 省略は ?? か === undefined で調べる
//   例: tagText("重要", "red") → "<重要:red>"
//   例: tagText("note", "") → "<note:>"
//
// 2. tagLine
//   引数: names（readonly string[]）
//   引数: color?（string）
//   戻り値: string
//     タグを入力順に半角スペース1個でつないだ文字列。タグがなければ ""
//   条件:
//     - 各名前の前後の空白を除き、空になった名前を飛ばす
//     - 残った名前を tagText に渡す。color は省略と空文字を区別する
//   例: tagLine([" 写真 ", "", "犬"], "青") → "<写真:青> <犬:青>"
//
// 復習 問1、問3、問8、05章Q01問10

export function tagText() {}
