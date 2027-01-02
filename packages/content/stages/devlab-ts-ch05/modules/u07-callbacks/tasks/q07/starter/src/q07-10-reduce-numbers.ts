// 問10 配列を先頭から一つの数値にまとめる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. reduceNumbers
//   引数: numbers（readonly number[]）
//   引数: fn（(acc: number, n: number) => number）※ ここまでの値と次の要素を受け取る
//   引数: initial（number）※ 最初の値
//   戻り値: number
//     最後に fn が返した値。空の配列なら initial
//   条件:
//     - function で宣言し、for か for-of の中で fn を呼ぶ
//     - 先頭から順に各要素で1回呼び、その結果を次の呼び出しに渡す
//     - map、filter、find、some、every、reduce、forEach は使わない
//   例: reduceNumbers([1, 2, 3], (acc, n) => acc - n, 20) → 14
//
// 2. sumSelected
//   引数: numbers（readonly number[]）
//   引数: keep（(n: number) => boolean）※ 先頭から順に、各要素を1回ずつ判定する
//   引数: initial（number）※ 合計の初期値
//   戻り値: number
//     判定が true の要素を initial に足した値。該当なしなら initial
//   条件: 合計には reduceNumbers を使う
//   例: sumSelected([1, -2, 4], (n) => n > 0, 10) → 15
//
// 復習 問4、問9、05章Q02問13、05章Q05問1

export function reduceNumbers() {}
