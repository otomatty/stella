// 問10 元の座標を保ったまま、動かした先の点を作る
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス FixedPoint
//   コンストラクタの引数: x（number）※ readonly のフィールド x に入れる
//   コンストラクタの引数: y（number）※ readonly のフィールド y に入れる
//
// メソッド moved
//   引数: dx（number）※ x の移動量
//   引数: dy（number）※ y の移動量
//   戻り値: FixedPoint
//     x に dx、y に dy を足した新しい FixedPoint。両方が 0 でも別のものを返す
//   条件: 元の座標は変えない
//   例:
//     const p = new FixedPoint(1, 2);
//     p.moved(-2, 3).x → -1
//     p.moved(0, 0) === p → false
//
// 復習 問1、問9、06章Q01問18

export class FixedPoint {}
