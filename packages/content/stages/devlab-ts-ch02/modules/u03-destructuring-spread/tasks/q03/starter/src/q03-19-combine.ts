// 問19 { x } と { y } を合わせて { x, y } にする
//     例: combine({ x: 1 }, { y: 2 }) → { x: 1, y: 2 }
// 引数と戻り値には型注釈を付けます。
// 2つのオブジェクトをスプレッド構文でまとめます。
//
// 追加する関数も同じファイルから export します。
// translate(point: { readonly x: number; readonly y: number }, delta: { x?: number;
//   y?: number }): { x: number; y: number; distance: number }
// 指定のある座標だけ移動量を足し、combine で新しい座標を作ります。
// distance は移動後の座標から原点までの縦横の距離の和です。元は変えません。
// 例　translate(Object.freeze({x:3,y:-2}),{x:-5}) → {x:-2,y:-2,distance:4}
// combine は function で宣言し、スプレッド構文を使います。
//
// 復習　問4、問9、問15、02章Q01問11、02章Q02問15

export function combine() {}
