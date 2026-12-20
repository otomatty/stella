// 問19 r、g、b から、色のオブジェクト { r, g, b } を作る
//     例: makeColor(0, 128, 255) → { r: 0, g: 128, b: 255 }
// 引数と戻り値には型注釈を付けます。
// オブジェクトの型は { name: string; age: number } のように書きます。型に type で名前を付けてもかまいません。
//
// 追加する関数も同じファイルから export します。
// blend(a: { r: number; g: number; b: number }, b: { r: number; g: number; b: number }): { r: number;
//   g: number; b: number }
// 各色の成分は0〜255の整数です。同じ成分同士の平均を整数に四捨五入し、
// makeColor で混ぜた色を新しく作ります。元の2色は変更しません。
// 例 blend({r:0,g:10,b:255},{r:255,g:20,b:0}) → {r:128,g:15,b:128}
// 混ぜる前に両方の色を問18の基準で検査します。1成分でも0〜255の整数でなければ Error を投げます。
//
// 復習 問11、問17、問18、01章Q04問14

export function makeColor() {}
