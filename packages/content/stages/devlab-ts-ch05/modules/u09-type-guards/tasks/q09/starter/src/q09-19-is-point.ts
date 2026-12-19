// 問19 【型ガード】x と y が数値のオブジェクトか。戻り値の型は value is { x: number; y: number }
//
// 入力: value（unknown）
// 出力: 真偽値。value が、数値の x と数値の y を持つオブジェクトなら true、そうでなければ false
// 例:
//   isPoint({ x: 1, y: 2 }) → true
//   isPoint({ x: 1 }) → false
// 条件:
//   - 戻り値の型は型述語（value is …）にする
//   - 引数に型注釈を付ける
//   - any は使わない
//
// 追加する関数も同じファイルから export します。
// validPoints(values: readonly unknown[], accept: (x: number, y: number) => boolean): [number, number][]
// isPoint で型を確かめた後、両方とも有限な座標だけを順に accept で1回ずつ判定します。
// 通過した点をタプルで返します。
// 例　validPoints([{x:0,y:1},null,{x:2,y:1}],(x,y)=>x<y) → [[0,1]]
//
// 復習　問7、問17、問18、05章Q06問18、05章Q07問2

export function isPoint() {}
