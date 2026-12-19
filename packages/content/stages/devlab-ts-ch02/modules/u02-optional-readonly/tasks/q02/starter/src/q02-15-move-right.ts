// 問15 読み取り専用の座標 { x, y } の x を1増やした、新しい座標を返す
//     例: moveRight({ x: 1, y: 2 }) → { x: 2, y: 2 }
// 引数と戻り値には型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// shift(point: { readonly x: number; readonly y: number }, options: { steps?: number;
//   max?: number }): { readonly x: number; readonly y: number }
// x を steps（省略なら1）だけ増やし、max がある場合だけその値を上限にします。
// 元の点を変えず、新しい点を返します。値はすべて0以上です。
// 例　shift({x:2,y:4},{}) → {x:3,y:4}
//
// 復習　問6、問8、問14、01章Q04問9、02章Q01問11

export function moveRight() {}
