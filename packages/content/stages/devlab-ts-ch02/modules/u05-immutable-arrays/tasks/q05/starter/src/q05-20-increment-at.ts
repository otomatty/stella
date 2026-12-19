// 問20 index 番目の要素だけを1増やした新しい配列を返す
//     例: incrementAt([1, 1, 1], 1) → [1, 2, 1]
// 引数と戻り値には型注釈を付けます。
// 指定の位置だけ変更した配列を作るには map が使えます。
//
// 追加する関数も同じファイルから export します。
// voteCounts(counts: readonly number[], votes: readonly number[],
//   settings: { limit?: number }): { counts: number[]; top: number[] }
// 投票先は0始まりの整数で、範囲外の票だけ無視します。同じ投票先には何度でも incrementAt で加算します。
// 更新後の得票数と、重複を除いた得票数を降順に上位 limit 件まで返します。limit は0以上の整数で省略なら3。
// 元の配列は変えず、票がなくてもコピーを返します。
// 例　voteCounts(Object.freeze([1,0,10]),Object.freeze([0,1,1,-1,3]),{}) → {counts:[2,2,10],top:[10,2]}
//
// 復習　問7、問17、問19、02章Q01問3、02章Q02問6、02章Q04問19

export function incrementAt() {}
