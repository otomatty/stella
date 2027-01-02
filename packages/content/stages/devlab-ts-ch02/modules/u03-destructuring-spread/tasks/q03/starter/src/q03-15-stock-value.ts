// 問15 元の在庫金額と、価格変更や入荷後の在庫金額を求める
// 関数を2つ書く。どちらも export する。
// Item 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. stockValue
//   引数: { price, stock }（Item）
//   戻り値: number
//     在庫金額（価格 × 在庫）
//   条件:
//     - function で宣言する
//     - 引数の位置で { price, stock } に分割代入する
//   例: stockValue({ id: 1, name: "りんご", price: 150, stock: 12 }) → 1800
//
// 2. projectedValue
//   引数: item（Item）
//   引数: change（{ price?: number; arrival?: number }）※ 新しい価格と入荷数
//   戻り値: number
//     新しい価格と入荷数を反映したあとの在庫金額
//   条件:
//     - price を省略したら元の価格を使う。指定された0円はそのまま使う
//     - 元の在庫に arrival を足す。省略したら0を使う
//     - 元の商品を変えず、変更を反映したコピーを stockValue に渡す
//   例: projectedValue({ id: 1, name: "米", price: 100, stock: 2 }, { arrival: 2 }) → 400
//   例: projectedValue({ id: 1, name: "米", price: 100, stock: 2 }, { price: 0 }) → 0
//   （図は Web の問題ページにあります）
//
// 復習 問4、問12、問14、02章Q01問9、02章Q02問12

export type Item = { id: number; name: string; price: number; stock: number };

export function stockValue() {}
