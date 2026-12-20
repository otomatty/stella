// 問題
// 商品を表す型 Item は定義済みです。在庫を集計する関数を書いてください。
// 引数の配列は readonly Item[] にし、元の配列や商品のオブジェクトは変えないこと。
//
// 1. 型 CategoryTotals を、インデックス型（キーがカテゴリ名の文字列、値が数値）として定義して export する
//
// 2. outOfStock(items)
//    在庫が0の商品の名前を、配列の順に並べて返す
//
// 3. totalByCategory(items)
//    カテゴリごとの在庫金額（price × stock）の合計を、CategoryTotals で返す
//    例: { 文具: 20000, 飲料: 4500 }
//
// 4. applySale(items, category, percentOff)
//    category の商品だけを percentOff パーセント引きの価格にした、新しい配列を返す。
//    1円未満は切り捨てる。ほかのカテゴリの商品は、そのまま入れる
//    ヒント: 小数の誤差を避けるため、price * (100 - percentOff) / 100 の順で計算する
//
// 5. inventoryReport(items)
//    商品数（items の要素の数）、在庫切れ（在庫が0の商品の数）、在庫金額（price × stock の合計。
//    3桁ごとにカンマで区切る）を、"商品数 4、在庫切れ 1、在庫金額 24,500円" の形の文字列にして返す
//
// このファイルに書く関数（export は不要）
// - sum(numbers): readonly number[] の合計を返す。空の配列なら 0。
//   5. の在庫金額は、この sum で合計する。
//
// 追加する関数も同じファイルから export します。
// saleReport(items: readonly Item[], category: string, discount: number): { top: string | undefined;
//   totals: CategoryTotals; text: string }
// applySale の結果で totalByCategory と inventoryReport を作り、在庫金額が最も高い分類を top に入れます。
// 同額なら Object.entries の先頭、空なら undefined。入力は変更しません。
// 例 saleReport([{name:"紅茶",category:"飲料",price:101,stock:2},{name:"米",category:"食品",price:160,
//   stock:1},{name:"水",category:"飲料",price:50,stock:0}],"飲料",25) → {top:"食品",totals:{飲料:150,
//   食品:160},text:"商品数 3、在庫切れ 1、在庫金額 310円"}
// 表自身の項目だけを使います。toString や constructor、__proto__ も通常のキーと同じ扱いです。
// キーと値のペアから表を作るには Object.fromEntries が使えます。
// 先にすべてのキーの初期値を0にした表を作っておくと、継承した値を読み取らずに集計できます。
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
