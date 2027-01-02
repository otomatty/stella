// 問題
// 商品の在庫を集計し、値引き後の報告も作る。
// 型を1つと関数を6つ書く。
// Item 型は定義済み。
// CategoryTotals を export する。
// 関数は sum 以外を export する。
// 引数と戻り値に型注釈を付ける。
// 元の配列や商品のオブジェクトは変えない。
//
// 1. sum
//   引数: numbers（readonly number[]）
//   戻り値: number
//     numbers の合計。空の配列なら0
//   条件:
//     - export は不要
//     - inventoryReport の在庫金額の合計に使う
//   例: sum([200, 150]) → 350
//   例: sum([]) → 0
//
// 2. 型 CategoryTotals
//   キーがカテゴリ名の文字列、値が数値のインデックス型
//
// 3. outOfStock
//   引数: items（readonly Item[]）
//   戻り値: string[]
//     在庫が0の商品の名前を入力順に並べた配列。在庫切れがなければ []
//   例:
//     items: [{ name: "ペン", category: "文具", price: 120, stock: 0 }]
//     結果: ["ペン"]
//   例: outOfStock([]) → []
//
// 4. totalByCategory
//   引数: items（readonly Item[]）
//   戻り値: CategoryTotals
//     カテゴリごとに在庫金額（price × stock）を合計した表。空の配列なら {}
//   条件:
//     - 集計表に登録した項目だけを使う
//     - toString・constructor・__proto__ もほかのカテゴリ名と同じように扱う
//   補足:
//     - キーと値のペアから表を作るには Object.fromEntries が使える
//     - 各カテゴリの金額を0にした表を用意してから集計することもできる
//   例:
//     items: [{ name: "ノート", category: "文具", price: 200, stock: 100 }]
//     結果: { 文具: 20000 }
//   例: totalByCategory([]) → {}
//
// 5. applySale
//   引数: items（readonly Item[]）
//   引数: category（string）※ 値引きするカテゴリ
//   引数: percentOff（number）※ 値引き率（パーセント）
//   戻り値: Item[]
//     category の商品の価格だけを値引きし、入力順に並べた新しい配列
//   条件:
//     - 値引き後の価格は1円未満を切り捨てる
//     - ほかのカテゴリの商品は同じオブジェクトをそのまま入れる
//   補足: 小数の誤差を避けるため、price * (100 - percentOff) / 100 の順で計算する
//   例:
//     items: [{ name: "紅茶", category: "飲料", price: 101, stock: 2 }]
//     category: "飲料"
//     percentOff: 25
//     結果: [{ name: "紅茶", category: "飲料", price: 75, stock: 2 }]
//
// 6. inventoryReport
//   引数: items（readonly Item[]）
//   戻り値: string
//     "商品数 4、在庫切れ 1、在庫金額 24,500円" の形
//   条件:
//     - 商品数は items の要素数、在庫切れは在庫が0の商品の数
//     - 在庫金額は各商品の price × stock を sum で合計する
//     - 在庫金額は右から3桁ごとにカンマで区切る
//   例:
//     items: [{ name: "ノート", category: "文具", price: 200, stock: 100 }]
//     結果: "商品数 1、在庫切れ 0、在庫金額 20,000円"
//   例: inventoryReport([]) → "商品数 0、在庫切れ 0、在庫金額 0円"
//
// 7. saleReport
//   引数: items（readonly Item[]）
//   引数: category（string）※ 値引きするカテゴリ
//   引数: discount（number）※ 値引き率（パーセント）
//   戻り値: { top: string | undefined; totals: CategoryTotals; text: string }
//     top → totals で在庫金額が最も高いカテゴリ。空なら undefined
//     totals → 値引き後の商品を totalByCategory で集計した結果
//     text → 値引き後の商品を inventoryReport でまとめた結果
//   条件:
//     - 値引き後の商品は applySale で作る
//     - 在庫金額が同じなら Object.entries で先に出たカテゴリを top にする
//   例:
//     items: [
//       { name: "紅茶", category: "飲料", price: 101, stock: 2 },
//       { name: "米", category: "食品", price: 160, stock: 1 },
//       { name: "水", category: "飲料", price: 50, stock: 0 },
//     ]
//     category: "飲料"
//     discount: 25
//     結果: { top: "食品", totals: { 飲料: 150, 食品: 160 }, text: "商品数 3、在庫切れ 1、在庫金額 310円" }
//
// 復習 問10、問14、問17、02章Q03問12、02章Q04問1、02章Q06問17、02章Q07問18

function sum() {}

export type Item = {
  name: string;
  category: string;
  price: number;
  stock: number;
};

export type CategoryTotals = unknown;

export function outOfStock() {}

export function totalByCategory() {}

export function applySale() {}

export function inventoryReport() {}
