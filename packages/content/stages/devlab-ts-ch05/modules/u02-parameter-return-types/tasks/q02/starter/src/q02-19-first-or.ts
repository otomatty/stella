// 問19 候補の先頭から表示名を選ぶ
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. firstOr
//   引数: items（readonly string[]）
//   引数: fallback（string）※ 候補がないときの値
//   戻り値: string
//     items に要素がある → 最初の要素
//     items が空 → fallback
//   例: firstOr([], "なし") → "なし"
//
// 2. selectLabel
//   引数: labels（readonly string[]）※ 表示名の候補
//   引数: target（{ name: string }）※ 表示名を変える対象
//   引数: fallback（string）※ 候補が残らないときの値
//   戻り値: boolean
//     選んだ値が現在の name と同じ → target を変えずに false
//     選んだ値が現在の name と違う → target そのものの name を更新して true
//   条件: 各候補の前後の空白を除き、空になったものを飛ばして firstOr に渡す
//   例:
//     const target = { name: "x" };
//     selectLabel([" ", " a ", "b"], target, "z") → true
//     target → { name: "a" }
//     selectLabel([" a "], target, "z") → false
//     selectLabel([" "], target, "z") → true
//     target → { name: "z" }
//
// 復習 問9、問14、問15、01章Q05問9、05章Q01問17

export function firstOr() {}
