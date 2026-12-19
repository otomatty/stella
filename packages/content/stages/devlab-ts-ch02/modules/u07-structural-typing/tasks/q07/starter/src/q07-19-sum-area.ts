// 問19 width × height の合計を返す。Box と Paper が混ざった配列も渡せる
//     例: sumArea([{ width: 2, height: 3 }, { width: 1, height: 1 }]) → 7
// 引数と戻り値には型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// areaGroups(shapes: readonly { width: number; height: number }[]): { wide: number; tall: number;
//   square: number }
// 幅と高さだけが共通の配列を横長・縦長・正方形に分け、各組で sumArea を使います。該当なしは0です。
// 例　areaGroups([{width:4,height:2},{width:1,height:3},{width:2,height:2}]) → {wide:8,tall:3,square:4}
//
// 復習　問12、問14、問15、02章Q01問10、02章Q04問7

export type Box = { width: number; height: number; depth: number };

export type Paper = { width: number; height: number };

export function sumArea() {}
