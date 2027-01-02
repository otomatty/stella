// 問19 座標を組み合わせ、移動後の位置と原点までの距離を求める
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. combine
//   引数: a（{ x: number }）※ 横の座標
//   引数: b（{ y: number }）※ 縦の座標
//   戻り値: { x: number; y: number }
//     x → a の x
//     y → b の y
//   条件:
//     - function で宣言する
//     - 2つをスプレッド構文でまとめ、新しいオブジェクトを作る
//   例: combine({ x: 1 }, { y: 2 }) → { x: 1, y: 2 }
//
// 2. translate
//   引数: point（{ readonly x: number; readonly y: number }）※ 移動前の座標
//   引数: delta（{ x?: number; y?: number }）※ 横と縦に足す移動量
//   戻り値: { x: number; y: number; distance: number }
//     x → point の x に横の移動量を足した値
//     y → point の y に縦の移動量を足した値
//     distance → 移動後の位置から原点までの横の距離と縦の距離の合計
//   条件:
//     - 移動量を省略した方向は0として扱う
//     - combine で新しい座標を作る
//     - 元のオブジェクトを変えない
//   例: translate({ x: 3, y: -2 }, { x: -5 }) → { x: -2, y: -2, distance: 4 }
//   例: translate({ x: -2, y: 4 }, {}) → { x: -2, y: 4, distance: 6 }
//   （図は Web の問題ページにあります）
//
// 復習 問4、問9、問15、02章Q01問11、02章Q02問15

export function combine() {}
