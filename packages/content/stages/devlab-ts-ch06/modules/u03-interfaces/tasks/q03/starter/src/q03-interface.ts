// 問題
// インターフェースを1つ、クラスを2つ、関数を3つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. インターフェース Shape
//   プロパティ: readonly name（string）※ 図形の名前
//   メソッド: area(): number ※ 面積
//   メソッド: perimeter(): number ※ 周りの長さ
//
// 2. クラス Circle implements Shape
//   コンストラクタの引数: radius（number）※ 半径
//   フィールド: readonly name（string）※ 値は "円"
//
// メソッド area
//   引数: なし
//   戻り値: number
//     円の面積（Math.PI × 半径 × 半径）
//
// メソッド perimeter
//   引数: なし
//   戻り値: number
//     円周（2 × Math.PI × 半径）
//   例:
//     const circle = new Circle(3);
//     circle.area() → 9 * Math.PI
//     circle.perimeter() → 6 * Math.PI
//
// 3. クラス Rectangle implements Shape
//   コンストラクタの引数: width（number）※ 幅
//   コンストラクタの引数: height（number）※ 高さ
//   フィールド: readonly name（string）※ 値は "長方形"
//
// メソッド area
//   引数: なし
//   戻り値: number
//     幅 × 高さ
//
// メソッド perimeter
//   引数: なし
//   戻り値: number
//     幅と高さの和の2倍
//   例:
//     const rect = new Rectangle(2, 3);
//     rect.area() → 6
//     rect.perimeter() → 10
//
// 4. totalArea
//   引数: shapes（readonly Shape[]）
//   戻り値: number
//     各図形の面積の合計。図形がなければ 0
//   例: totalArea([new Rectangle(2, 3), new Rectangle(1, 1)]) → 7
//
// 5. largest
//   引数: shapes（readonly Shape[]）
//   戻り値: Shape | undefined
//     図形がある → 面積が最大の図形をそのまま（同じオブジェクト）返す
//     図形がない → undefined
//   条件: 面積が同じなら先の図形を選ぶ
//   例:
//     const rect = new Rectangle(2, 3);
//     largest([new Circle(1), rect]) === rect → true
//
// 6. shapeReport
//   引数: shapes（readonly Shape[]）
//   引数: limit（number）※ 周りの長さの上限
//   戻り値: { count: number; area: number; largestName: string | undefined }
//     count → 周りの長さが limit 以下の図形の個数
//     area → 選んだ図形の面積の合計。該当がなければ 0
//     largestName → 選んだ中で面積が最大の図形の名前。該当がなければ undefined
//   条件:
//     - 面積の合計は totalArea、最大の図形は largest で求める
//     - 同じ面積なら先の図形の名前を返す
//     - Shape と同じ形のオブジェクトリテラルも使える
//   例:
//     shapeReport([new Rectangle(2, 2), new Circle(3)], 8)
//       → { count: 1, area: 4, largestName: "長方形" }
//
// 復習 問2、問4、問17、06章Q01問3、06章Q02問10

export type Shape = unknown;

export class Circle {}

export class Rectangle {}

export function totalArea() {}

export function largest() {}
