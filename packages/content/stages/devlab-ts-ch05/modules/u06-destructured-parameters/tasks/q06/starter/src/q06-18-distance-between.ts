// 問18 2つの点 { x, y } の距離を返す。分割代入で名前を付け替える（{ x: x1, y: y1 }）
//     例: distanceBetween({ x: 0, y: 0 }, { x: 3, y: 4 }) → 5
// 引数と戻り値には型注釈を付けてください。
// 2つの点は、それぞれ引数の位置で分割代入してください。
//
// 追加する関数も同じファイルから export します。
// pathDistance({x,y}: {x:number;y:number}, ...points: {x:number;y:number}[]): number
// 最初の点を分割代入し、残りは残余引数で受け取ります。
// 連続する点の距離を distanceBetween で求めて合計します。最後から先頭へは戻りません。
// 例 pathDistance({x:1,y:2},{x:4,y:6},{x:4,y:8}) → 7
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習 問4、問9、問16、02章Q06問7、05章Q05問18

export function distanceBetween() {}
