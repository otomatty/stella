// 問5 買い物かごに商品を入れ、合計金額を出す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス ShoppingCart
//   条件: 商品名・単価・個数は private のフィールドに持つ（名前は自由）
//
// メソッド add
//   引数: name（string）※ 商品名
//   引数: price（number）※ 単価
//   引数: quantity（number）※ 個数。省略すると 1
//   戻り値: void
//     商品を足す。同じ名前の商品があれば個数だけ増やし、最初の単価を使う
//   条件: 省略時の値は quantity = 1 のように引数に書き、型注釈は付けない
//
// メソッド remove
//   引数: name（string）※ 商品名
//   戻り値: void
//     name の商品をすべて取り除く
//
// メソッド total
//   引数: なし
//   戻り値: number
//     商品ごとの単価 × 個数の合計。かごが空なら 0
//   例:
//     const cart = new ShoppingCart();
//     cart.add("水", 12);
//     cart.add("水", 15, 3);
//     cart.total() → 48
//     cart.remove("水");
//     cart.total() → 0
//
// 復習 問2、問4、06章Q01問14、06章Q02問7

export class ShoppingCart {}
