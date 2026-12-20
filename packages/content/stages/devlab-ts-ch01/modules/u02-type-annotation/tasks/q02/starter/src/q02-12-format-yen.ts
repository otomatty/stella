// 問12 金額を3桁ごとのカンマ区切りにし、「円」を付ける
// 引数: amount（number。0 以上の整数の金額）
// 出力: 3 桁ごとに半角カンマで区切り、最後に「円」を付けた文字列（string）
// 例:
//   formatYen(1234) → "1,234円"
//   formatYen(1000000) → "1,000,000円"
// 条件: 引数にも戻り値にも型注釈を付ける。引数の型は (number)、戻り値の型は string になる。
//
// 追加する関数も同じファイルから export します。
// taxLabel(price: number, quantity: number): string
// 単価と個数は0以上の整数です。小計の10%を税額とし、1円未満を切り捨てます。
// 小計と税額の合計を formatYen で表示します。
// 例 taxLabel(399,3) → "1,316円"
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習 問5、問11、01章Q01問1

export function formatYen() {}
