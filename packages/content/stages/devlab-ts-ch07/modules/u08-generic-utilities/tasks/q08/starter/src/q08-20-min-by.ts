// 問20 fn の値がいちばん小さい要素。同じなら先の方。空なら undefined
//     例: minBy(["abc", "a", "b"], (s) => s.length) → "a"
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。
// 比較値は NaN を除く数値です。型 Ranked<T> = { item: T; score: number; index: number } を export します。
//
// 追加する関数も同じファイルから export します。
// bestRows<T>(items: readonly T[], key: (x: T) => string | number, score: (x: T) => number,
//   options: Partial<{ min: number; limit: number }>): Pick<Ranked<T>, "item" | "score">[]
// 最初に key ごとの先頭1件だけを残し、各件の点数を1度だけ計算します。min があればその点数以上を対象に、
// minBy で最小の点から順に最大 limit 件を取り出します。同点なら元の順で、limit を省略したら全件です。
// 結果には元の位置を含めません。
//
// 復習 問4、問5、問12、問19、07章Q03問10、07章Q04問12、07章Q07問8

export function minBy() {}
