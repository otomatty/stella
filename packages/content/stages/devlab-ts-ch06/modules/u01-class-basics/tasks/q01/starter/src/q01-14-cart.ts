// 問14 買い物かごの品を出し入れし、合計金額を求める
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Cart
//   フィールド: items（{ name: string; price: number }[]）※ 始めは []
//
// メソッド add
//   引数: name（string）※ 品名
//   引数: price（number）※ 価格
//   戻り値: void
//     品名と価格を持つ品を items の末尾に足す
//
// メソッド total
//   引数: なし
//   戻り値: number
//     品の価格の合計。空なら 0
//
// メソッド remove
//   引数: name（string）※ 取り除く品の名前
//   戻り値: number
//     同名の品をすべて取り除き、その件数を返す。該当する品がなければ 0
//   条件: 残った品の順番は保つ
//   例:
//     const c = new Cart();
//     c.add("桃", 200);
//     c.add("水", 70);
//     c.add("桃", 160);
//     c.remove("桃") → 2
//     c.total() → 70
//
// 復習 問6、問9、問13、05章Q02問1、05章Q07問4

export class Cart {}
