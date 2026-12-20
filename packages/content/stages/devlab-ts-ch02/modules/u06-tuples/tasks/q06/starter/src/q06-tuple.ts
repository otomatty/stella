// 問題
// 1. 座標を表す型 Point を、[x, y] の2つの数値を持つタプル型として定義して export してください
//
// 2. distance(a, b) を書いてください。2点間の距離を返す
//    例: distance([0, 0], [3, 4]) → 5
//    ヒント: Math.hypot または Math.sqrt
//
// 3. midpoint(a, b) を書いてください。2点の中点を Point で返す
//    const [x1, y1] = a; のように、配列の分割代入を使うこと
//    例: midpoint([0, 0], [4, 2]) → [2, 1]
//
// 4. minMax(numbers) を書いてください
//    [最小値, 最大値] のタプルを返す。引数は readonly number[]。空の配列なら Error を投げる
//    例: minMax([3, 1, 2]) → [1, 3]
//    戻り値の型注釈を書かないと、どんな型に推論されるかも確かめておくこと
//
// 追加する関数も同じファイルから export します。
// route(points: readonly Point[]): { center: Point; length: number }
// 点を囲む最小の座標軸に平行な長方形の中心と、順に線で結んだ移動距離の合計を返します。
// x と y の範囲を minMax で別々に求め、その対角の両端を midpoint に渡します。
// 連続する点の距離には distance を使い、最後から先頭へは戻りません。空なら Error です。
// 例 route([[0,0],[3,4],[3,0]]) → {center:[1.5,2],length:9}
//
// 復習 問7、問16、問19、02章Q01問11、02章Q04問12、02章Q05問3

export type Point = unknown;

export function distance() {}

export function midpoint() {}

export function minMax() {}
