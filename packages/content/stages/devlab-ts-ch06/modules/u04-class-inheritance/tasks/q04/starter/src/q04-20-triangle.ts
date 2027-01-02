// 問20 多角形のクラスを継承して使い分け、条件に合う図形を集計する
// インターフェースを1つ、クラスを3つ、関数を1つ書く。すべて export し、型注釈を付ける。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. インターフェース Described
//   メソッド: describe(): string
//
// 2. クラス Polygon implements Described
//   コンストラクタの引数: sides（number）※ 辺の数。readonly のフィールド sides に入れる
//
// メソッド describe
//   引数: なし
//   戻り値: string
//     "5角形" の形
//   例: new Polygon(5).describe() → "5角形"
//
// 3. クラス Triangle extends Polygon
//   コンストラクタの引数: なし
//   条件: constructor で super(3) を呼ぶ
//   例: new Triangle().describe() → "3角形"
//
// 4. クラス NamedPolygon extends Polygon
//   コンストラクタの引数: sides（number）
//   コンストラクタの引数: name（string）※ private readonly のフィールド name に入れる
//   条件: constructor の最初に super(sides) を呼ぶ
//
// 上書きするメソッド describe
//   引数: なし
//   戻り値: string
//     "家（5角形）" の形
//   条件: "5角形" の部分は super.describe() で作る
//   例: new NamedPolygon(5, "家").describe() → "家（5角形）"
//
// 5. polygonReport
//   引数: shapes（readonly Polygon[]）
//   引数: accept（(sides: number) => boolean）※ 辺の数を受け取り、集計に入れるなら true を返す
//   戻り値: { triangles: number; names: string[]; sides: number }
//     triangles → Triangle から作った図形の数
//     names → describe の結果。辺の少ない順で、同じ辺の数なら shapes の順
//     sides → 辺の数の合計
//   条件:
//     - accept が true を返した図形だけを集計する
//     - shapes は変えない
//   例:
//     const shapes = [new NamedPolygon(5, "家"), new Polygon(6), new Triangle()];
//     polygonReport(shapes, (s) => s <= 5)
//       → { triangles: 1, names: ["3角形", "家（5角形）"], sides: 8 }
//
// 復習 問14、問15、問18、06章Q01問16、06章Q02問2、06章Q03問11

// ここから下に書く
