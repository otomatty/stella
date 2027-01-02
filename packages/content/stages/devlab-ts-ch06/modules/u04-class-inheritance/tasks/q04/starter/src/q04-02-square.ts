// 問2 図形クラスを継承し、正方形の面積を求める
// クラスを2つ書く。どちらも export し、フィールド・引数・戻り値に型注釈を付ける。
//
// 1. クラス Shape
//   条件: 引数なしで new できる
//
// メソッド area
//   引数: なし
//   戻り値: number
//     0
//   例: new Shape().area() → 0
//
// 2. クラス Square extends Shape
//   コンストラクタの引数: size（number）※ 一辺の長さ。フィールド size に入れる。0 や小数もある
//   条件: constructor の最初に super() を呼ぶ
//
// 上書きするメソッド area
//   引数: なし
//   戻り値: number
//     size × size
//   例: new Square(1.5).area() → 2.25
//
// 復習 問1、06章Q01問2、06章Q03問2

// ここから下に書く
