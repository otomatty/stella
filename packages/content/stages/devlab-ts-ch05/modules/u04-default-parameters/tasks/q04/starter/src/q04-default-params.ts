// 問題
// 引数を省略したときの値（デフォルト引数。page = 1 のように書く）を使って、次の3つの関数を書いてください。
// デフォルト値を書いた引数には、型注釈を書かなくてよい（値から推論される）。
// それ以外の引数と戻り値には型注釈を付けること。
//
// 1. paginate(items, page = 1, perPage = 10)
//    page ページ目（1から数える）の要素を返す。引数の配列は readonly string[]。page が 1 未満なら Error を投げる
//    例: 25個の要素で paginate(items, 3) → 21〜25番目の5個
//
// 2. repeatText(text, times = 2, separator = "")
//    text を times 回、separator をはさんでつなぐ
//    例: repeatText("ab") → "abab"、repeatText("ab", 3, "-") → "ab-ab-ab"
//
// 3. formatPrice(price, currency = "円", withTax = false)
//    withTax が true なら 10% の税を足す（1円未満は切り捨て）。3桁ごとにカンマで区切り、currency を付ける
//    例: formatPrice(1000) → "1,000円"、formatPrice(1000, "円", true) → "1,100円"
// page と perPage はどちらも正の整数に限ります。範囲外や小数なら Error を投げます。
//
// 追加する関数も同じファイルから export します。
// pricePage(prices: readonly number[], page = 1, perPage = 10, tax = false): string
// formatPrice に数値を渡し、paginate で指定ページに絞ります。対象がなければ空文字。
// あれば repeatText で作った3個のハイフンで金額をつなぎます。
// 例 pricePage([1000,200]) → "1,000円---200円"
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習 問3、問8、問9、05章Q01問17、05章Q02問13、05章Q03問8

export function paginate() {}

export function repeatText() {}

export function formatPrice() {}
