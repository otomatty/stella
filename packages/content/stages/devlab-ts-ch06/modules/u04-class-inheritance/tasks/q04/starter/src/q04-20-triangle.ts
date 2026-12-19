// 問20 Polygon(sides) の describe() は "5角形"。
// Polygon を継承した Triangle の constructor は引数なしで super(3) を呼ぶ
//     例: new Triangle().describe() → "3角形"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
// ここに Polygon と Triangle を書く
// Polygon の sides は readonly にします。
// さらに interface Described { describe(): string } を Polygon に implements し、
// Polygon を継承する NamedPolygon(sides: number, name: string) を作ります。name は private readonly で、
// describe は super.describe() に名前を添えて「名前（5角形）」のように返します。すべて export します。
//
// 追加する関数も同じファイルから export します。
// polygonReport(shapes: readonly Polygon[], accept: (sides: number) => boolean): { triangles: number;
//   names: string[]; sides: number }
// 判定を通った多角形だけを対象に、Triangle のインスタンス数、describe の結果の一覧、辺の合計を返します。
// 名前の一覧は辺が少ない順で、同じ辺数なら元の順です。元の配列は変えません。
//
// 復習　問14、問15、問18、06章Q01問16、06章Q02問2、06章Q03問11
