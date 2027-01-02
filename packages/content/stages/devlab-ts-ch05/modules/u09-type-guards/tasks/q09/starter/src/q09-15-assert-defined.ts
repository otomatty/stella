// 問15 名前がそろっているか確かめてつなぐ
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. assertDefined
//   引数: value（string | undefined）
//   戻り値: asserts value is string
//     undefined → "値がありません" の Error を投げる
//     文字列 → 何も返さない
//   条件: any は使わない
//   例: assertDefined(undefined) → Error "値がありません" を投げる
//
// 2. requireNames
//   引数: names（readonly (string | undefined)[]）
//   引数: separator?（string）※ 区切り。省略すると半角カンマ
//   戻り値: string
//     名前を入力順に separator でつないだ文字列
//   条件:
//     - 各要素を assertDefined で確かめ、失敗したら元の Error を伝える
//     - 空の名前も残す。separator の空文字もそのまま使う
//     - any は使わない
//   例: requireNames(["A", "", "B"]) → "A,,B"
//   例: requireNames(["A", "B"], "") → "AB"
//
// 復習 問6、問11、問14、05章Q03問1、05章Q04問8

export function assertDefined() {}
