// 問18 SITE_NAME と products を import し、"サンプル商店: りんご、みかん、ぶどう" の形の文字列を返す
// catalog() を書く（商品名を「、」でつなぐ）
//     例: catalog() → "サンプル商店: りんご、みかん、ぶどう"
// import 元は ./shared/q05-modules.lib です。
//
// 追加する関数も同じファイルから export します。
// budgetCatalog(max: number, hidden: ReadonlySet<string>): { title: string; prices: Map<string, string> }
// 共有ファイルの価格計算と表示も読み込みます。税込金額が上限以内で、非表示でない商品を安い順に並べます。
// 同額なら元の順で、title は店名と件数です。上限が負なら RangeError を投げます。
//
// 復習　問12、問14、問17、09章Q01問16、09章Q02問2、09章Q04問3

export function catalog() {}
