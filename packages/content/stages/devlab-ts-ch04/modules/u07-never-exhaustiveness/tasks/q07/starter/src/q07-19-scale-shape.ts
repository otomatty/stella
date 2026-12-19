// 問19 大きさを k 倍した、新しい図形を返す
//     例: scaleShape({ kind: "square", size: 2 }, 3) → { kind: "square", size: 6 }
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
//
// 追加する関数も同じファイルから export します。
// scaleAll(shapes: readonly Shape[], factor: unknown): Shape[]
// 倍率が有限の正の数でなければ Error。各図形を scaleShape に渡して、新しい配列を返します。
// 配列も個々の図形も変えません。
// 例　scaleAll([{kind:"square",size:3},{kind:"circle",radius:2}],0.5) → [{kind:"square",size:1.5},
//   {kind:"circle",radius:1}]
// scaleShape は function で宣言し、switch の default で判定対象の変数をそのまま assertNever に渡してください。
//
// 復習　問7、問8、問16、04章Q03問17、04章Q05問1、04章Q06問3

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Shape = { kind: "circle"; radius: number } | { kind: "square"; size: number };

export function scaleShape() {}
