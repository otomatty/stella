// 問18 移動量を足し、移動のたびに位置を記録する
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Vector
//   コンストラクタの引数: x（number）※ フィールド x に入れる
//   コンストラクタの引数: y（number）※ フィールド y に入れる
//
// メソッド plus
//   引数: other（Vector）
//   戻り値: Vector
//     x 同士と y 同士をそれぞれ足した新しい Vector
//
// メソッド length
//   引数: なし
//   戻り値: number
//     ベクトルの長さ
//   条件: Math.hypot を使う
//   例: new Vector(1, 2).plus(new Vector(2, 2)).length() → 5
//
// メソッド path
//   引数: ...moves（Vector[]）※ 移動量。個数は自由
//   戻り値: Vector[]
//     各移動の直後の位置を、毎回別の Vector として並べた配列。移動がなければ []
//   条件:
//     - 自分を出発点にし、moves を前から順に plus で足す
//     - 出発点と移動量は変えない
//   例:
//     const v = new Vector(1, 0);
//     const road = v.path(new Vector(2, 0), new Vector(0, 4));
//     road.map((p) => p.length()) → [3, 5]
//
// 復習 問1、問16、問17、04章Q03問6、05章Q05問18

export class Vector {}
