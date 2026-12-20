// 問題
// Record<Keys, Type> は、キーが Keys、値が Type のオブジェクトの型です。
// Keys にユニオン型を渡すと、そのすべてのキーを持つオブジェクトになります（1つでも欠けると型エラー）。
// 型 Category と Item は定義済みです。
//
// 1. countByCategory(items): カテゴリごとの商品の数を Record<Category, number> で返す。
//    商品が1つもないカテゴリも 0 として入れる
//
// 2. totalByCategory(items): カテゴリごとの価格の合計を Record<Category, number> で返す
//
// 3. 定数 CATEGORY_LABELS を Record<Category, string> として宣言して export する。
//    food は "食べ物"、drink は "飲み物"、other は "その他"
//
// 4. indexByName(items): 商品名をキー、商品を値にした Record<string, Item> を返す（同じ名前なら後の方）
// 引数と戻り値に型注釈を付けます。
// 商品名 __proto__ も通常のキーとして扱います。Object.fromEntries を使えます。
//
// 追加する関数も同じファイルから export します。
// saleSummary(items: readonly Item[], minimum: Partial<Record<Category, number>>): string[]
// indexByName で同名の商品を最後の1件に絞り、カテゴリごとの下限価格以上の商品を残します。
// 未指定の下限は0。countByCategory と totalByCategory を使い、該当のあるカテゴリだけを food、drink、
// other の順に CATEGORY_LABELS を使って表示します。
// 例 saleSummary([{name:"a",category:"food",price:20},{name:"b",category:"food",price:12},{name:"a",
//   category:"drink",price:0},{name:"c",category:"other",price:1}],{other:2}) → ["食べ物: 1件・12円",
//   "飲み物: 1件・0円"]
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// countByCategory（Record）、totalByCategory（Record）、indexByName（Record）。関数は function で宣言します。
//
// 復習 問13、問16、問18、07章Q01問19、07章Q02問19、07章Q03問10、07章Q04問13

export type Category = "food" | "drink" | "other";
export type Item = { name: string; category: Category; price: number };

export function countByCategory() {}

export function totalByCategory() {}

// ここに CATEGORY_LABELS を宣言する

export function indexByName() {}
