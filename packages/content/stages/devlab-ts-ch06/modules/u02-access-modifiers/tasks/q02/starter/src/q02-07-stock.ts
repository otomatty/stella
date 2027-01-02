// 問7 品ごとの在庫を管理し、足りるときだけ取り出す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Stock
//   フィールド: private 在庫（{ [item: string]: number }）※ 始めは {}。名前は自由
//
// メソッド add
//   引数: item（string）※ 品名
//   引数: n（number）※ 足す個数。正の整数
//   戻り値: void
//     item の在庫を n 個増やす
//
// メソッド count
//   引数: item（string）※ 品名
//   戻り値: number
//     item の在庫数。なければ 0
//
// メソッド take
//   引数: item（string）※ 品名
//   引数: n（number）※ 取り出す個数。正の整数
//   戻り値: boolean
//     在庫が n 個以上 → n 個減らして true
//     足りない → 在庫を変えず false
//   例:
//     const s = new Stock();
//     s.add("茶", 2);
//     s.take("茶", 3) → false
//     s.count("茶") → 2
//     s.take("茶", 2) → true
//     s.count("茶") → 0
//
// 復習 問3、問5、04章Q01問3、06章Q01問8

export class Stock {}
