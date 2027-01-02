// 問10 値や名前が最初に出る位置を探す
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. positionOf
//   引数: items（readonly string[]）
//   引数: target（string）※ 探す値
//   戻り値: number
//     同じ要素がある → 最初に見つかった位置（0から数える）
//     同じ要素がない → -1
//   補足: indexOf が使える
//   例: positionOf(["a", "b"], "b") → 1
//   例: positionOf(["a", "b"], "c") → -1
//
// 2. findName
//   引数: items（readonly string[]）※ 名前の配列
//   引数: target（string）※ 探す名前
//   戻り値: number
//     探す名前が前後の空白を除くと空 → -1
//     同じ名前がある → 最初に見つかった位置（0始まり）
//     同じ名前がない → -1（空の配列も含む）
//   条件:
//     - 両方の名前の前後の空白を除き、英字の大小を区別しない
//     - 名前の位置は positionOf で探す
//   例: findName(["A", " Bee ", "bee"], "BEE") → 1
//   例: findName(["", "a"], "  ") → -1
//   （図は Web の問題ページにあります）
//
// 復習 問5、問6、01章Q05問9

export function positionOf() {}
