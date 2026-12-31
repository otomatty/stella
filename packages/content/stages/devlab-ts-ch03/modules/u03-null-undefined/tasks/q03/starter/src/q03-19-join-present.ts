// 問19 姓と名をつなぎ、重複のない名前一覧を作る
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. joinPresent
//   引数: a（string | null）
//   引数: b（string | null）
//   戻り値: string
//     両方とも文字列 → a と b を半角スペースでつないだ文字列
//     片方だけ文字列 → その文字列
//     両方とも null → ""
//   条件: === null か !== null で調べる
//   例: joinPresent("山田", null) → "山田"
//
// 2. uniqueNames
//   引数: rows（readonly { first: string | null; last: string | null }[]）
//   戻り値: string[]
//     重複のない名前の配列（最初に出た順）。1件もなければ []
//   条件:
//     - 姓（last）、名（first）の順で joinPresent に渡す
//     - つないだ名前の前後の空白を除く
//     - 空になった名前と、2回目以降の同じ名前は入れない
//   例:
//     rows: [{ last: " 山", first: "空 " }, { last: null, first: "山 空" }, { last: "星", first: null }]
//     結果: ["山 空", "星"]
//
// 復習 問11、問16、問18、02章Q01問12、02章Q05問14

export function joinPresent() {}
