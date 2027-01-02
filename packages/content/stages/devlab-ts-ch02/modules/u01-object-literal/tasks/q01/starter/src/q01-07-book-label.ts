// 問7 本 { title, price } を「タイトル（価格円）」にする
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// bookLabel
//   引数: book（{ title: string; price: number }）
//   戻り値: string
//     タイトルに価格を続けた "TypeScript入門（2,800円）" の形
//   条件:
//     - 価格は3桁ごとにカンマで区切る
//     - 価格と "円" を全角の括弧で囲む。0円も表示する
//   補足: 型に type で名前を付けてもよい
//   例: bookLabel({ title: "TypeScript入門", price: 2800 }) → "TypeScript入門（2,800円）"
//   例: bookLabel({ title: "入門", price: 0 }) → "入門（0円）"
//
// 復習 問1、問4、01章Q02問12

export function bookLabel() {}
