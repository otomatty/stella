// 問10 "50%" を 0.5 にする。「%」で終わっていないか、数値でなければ "割合ではありません: <text>" の Error
//     例: parseRatio("50%") → 0.5
// 引数と戻り値に型注釈を付けます。
// 必要な部分を slice で取り出します。
// 数値に変換するには Number、有限の数値かの確認には Number.isFinite を使います。
//
// 追加する関数も同じファイルから export します。
// applyPercent(price: number, text: string): number
// parseRatio で読み取った割合を割引率にし、1円未満を切り捨てた値引額を引きます。
// 率が0〜100%を外れたら RangeError。
// 例 applyPercent(105,"10%") → 95
//
// 復習 問2、問7、04章Q01問9、04章Q05問3

export function parseRatio() {}
