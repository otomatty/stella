// 問9 shared/q05-modules.lib の export をすべて shop という名前でまとめて import し（import * as shop）、
// shop.SITE_NAME を使って siteTitle(page) を書く
//
// 入力: page（文字列）
// 出力: 文字列。「<page> | <サイト名>」の形。サイト名は shared/q05-modules.lib の SITE_NAME
// 例:
//   siteTitle("商品一覧") → "商品一覧 | サンプル商店"
// 条件:
//   - shared/q05-modules.lib の export をすべて shop という名前でまとめて import する（import * as shop）
//   - サイト名は shop の SITE_NAME から読む（文字列を直接書かない）
//   - 引数と戻り値に型注釈を付ける
//
// 追加する関数も同じファイルから export します。
// storeHeading(page: string, price: number): string
// shop の priceWithTax と formatYen を使って、siteTitle の後ろに税込価格を添えます。
// 例　storeHeading("新着",100) → "新着 | サンプル商店（110円）"
//
// 復習　問7、問8、06章Q01問5、06章Q03問14

export function siteTitle() {}
