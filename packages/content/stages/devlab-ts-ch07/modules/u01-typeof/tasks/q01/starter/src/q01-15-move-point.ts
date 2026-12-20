// 問15 点を dx、dy だけ動かした新しい点を返す。点の型は typeof ORIGIN
//     例: movePoint({ x: 1, y: 2 }, 3, 4) → { x: 4, y: 6 }
// 定義済みの定数は書き換えません。
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// positions(start: typeof ORIGIN, ...moves: [number, number][]): (typeof ORIGIN)[]
// movePoint を順に適用して各移動後の位置を記録します。開始地点は含めず、渡した点は変更しません。
// 例 positions(Object.freeze({x:1,y:0}),[1,-1],[2,2]) → [{x:2,y:-1},{x:4,y:1}]
// 元の関数は function で宣言し、指定された値から typeof を使って直接型を作ります。
//
// 復習 問6、問13、問14、06章Q01問18、06章Q02問10

export const ORIGIN = { x: 0, y: 0 };

export function movePoint() {}
