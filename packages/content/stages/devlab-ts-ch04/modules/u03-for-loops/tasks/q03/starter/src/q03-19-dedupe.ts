// 問19 重複を取り除いてタグの一覧を作る
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. dedupe
//   引数: items（readonly string[]）
//   戻り値: string[]
//     重複を除いた新しい配列。空の配列なら []
//   条件:
//     - function で宣言し、for か for-of で繰り返す
//     - 最初に出てきた順を保つ
//     - map、filter、reduce、forEach は使わない
//   例: dedupe(["a", "b", "a", "c", "b"]) → ["a", "b", "c"]
//
// 2. uniqueTags
//   引数: rows（readonly (readonly string[])[]）※ 行ごとのタグ
//   戻り値: string[]
//     重複のないタグを最初に出た順に並べた配列。残るタグがなければ []
//   条件:
//     - タグの前後の空白を除いて小文字にする
//     - 空文字になったタグは除く
//     - 行をまたぐ重複も dedupe で除く
//   例: uniqueTags([[" B ", "a"], [], ["A", "b", " C "]]) → ["b", "a", "c"]
//
// 復習 問10、問11、問17、01章Q05問9、02章Q05問14

export function dedupe() {}
