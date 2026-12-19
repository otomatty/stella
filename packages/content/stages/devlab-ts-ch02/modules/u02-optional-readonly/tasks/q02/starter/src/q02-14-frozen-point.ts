// 問14 x と y から、どちらも読み取り専用の座標 { x, y } を作る
//     例: frozenPoint(1, 2) → { x: 1, y: 2 }
// 引数と戻り値には型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// offsetPoint(point: { readonly x: number; readonly y: number }, change: { dx?: number;
//   dy?: number }): { readonly x: number; readonly y: number }
// 指定された移動量だけ元の座標に加え、frozenPoint で新しい点を作ります。省略された軸の移動量は0です。
// 例　offsetPoint({x:1,y:2},{dy:-3}) → {x:1,y:-1}
//
// 復習　問4、問7、02章Q01問3

export function frozenPoint() {}
