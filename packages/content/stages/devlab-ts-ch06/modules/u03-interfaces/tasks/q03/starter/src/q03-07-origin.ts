// 問7 原点の座標を作り、元を変えずに座標を移動する
// インターフェースを1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. インターフェース FixedPoint
//   プロパティ: readonly x（number）
//   プロパティ: readonly y（number）
//
// 2. origin
//   引数: なし
//   戻り値: FixedPoint
//     原点の座標
//   例: origin() → { x: 0, y: 0 }
//
// 3. shiftPoint
//   引数: p（FixedPoint）※ 移動前の座標
//   引数: dx（number）※ x の移動量
//   引数: dy（number）※ y の移動量
//   戻り値: FixedPoint
//     x に dx、y に dy を足した新しい座標
//   条件: p は変えない
//   例: shiftPoint(origin(), -1, 2) → { x: -1, y: 2 }
//
// 復習 問4、問6、06章Q01問18、06章Q02問10

// ここから下に書く
