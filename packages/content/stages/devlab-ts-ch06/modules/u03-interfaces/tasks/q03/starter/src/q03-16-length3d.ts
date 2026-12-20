// 問16 interface Point2D（x、y）と、それを継承した interface Point3D（z を足す）、
// 関数 length3d(p: Point3D): number（原点からの距離。Math.hypot）を書く
//     例: length3d({ x: 1, y: 2, z: 2 }) → 3
// 型は interface で宣言してください。
// インターフェースの継承には extends を使ってください。
// 引数と戻り値には型注釈を付けてください。
// ここに Point2D、Point3D、length3d を書く
//
// 追加する関数も同じファイルから export します。
// nearest(points: readonly Point3D[], accept: (p: Point2D) => boolean): Point3D | undefined
// 判定を通った点のうち、length3d が最小の元の点を返します。同じ距離なら最初、該当なしなら undefined です。
//
// 復習 問5、問7、問8、06章Q01問18、06章Q02問10
