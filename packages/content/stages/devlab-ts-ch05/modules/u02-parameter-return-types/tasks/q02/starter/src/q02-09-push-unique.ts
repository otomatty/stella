// 問9 重複しない名前だけを配列に足す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. pushUnique
//   引数: items（string[]）
//   引数: item（string）※ 追加する候補
//   戻り値: boolean
//     item がない → items の配列そのものの末尾に足して true
//     item がすでにある → items を変えずに false
//   例:
//     const items = ["a"];
//     pushUnique(items, "b") → true
//     pushUnique(items, "a") → false
//     items → ["a", "b"]
//
// 2. appendNames
//   引数: target（string[]）※ 追加先の配列
//   引数: names（readonly string[]）※ 追加する名前の候補
//   戻り値: number
//     追加できた名前の件数。追加がなければ 0
//   条件:
//     - 名前の前後の空白を除き、空になった名前は飛ばす
//     - 入力順に pushUnique で target の配列そのものに足す
//     - names は変えない
//   例:
//     const target = ["a"];
//     appendNames(target, [" a ", " ", "b", "b", "c"]) → 2
//     target → ["a", "b", "c"]
//
// 復習 問2、問8、02章Q05問14、05章Q01問17

export function pushUnique() {}
