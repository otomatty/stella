// 問9 品物と食品の税込価格をそれぞれの税率で求める
// クラスを2つ書く。どちらも export し、フィールド・引数・戻り値に型注釈を付ける。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. クラス Product
//   コンストラクタの引数: name（string）※ 品名。フィールド name に入れる
//   コンストラクタの引数: price（number）※ 税抜価格。フィールド price に入れる
//
// メソッド label
//   引数: なし
//   戻り値: string
//     "紙：108円" の形。品名と税込価格を全角のコロンでつなぎ、末尾に「円」を付ける
//   条件: 税込価格は priceWithTax() を呼んで求める
//   例: new Product("紙", 99).label() → "紙：108円"
//
// メソッド priceWithTax
//   引数: なし
//   戻り値: number
//     税率10%の税込価格。1円未満は切り捨て
//   例: new Product("ペン", 200).priceWithTax() → 220
//
// 2. クラス Food extends Product
//   コンストラクタの引数: Product と同じ
//   条件: label は Product にだけ書き、Food は引き継いで使う
//
// 上書きするメソッド priceWithTax
//   引数: なし
//   戻り値: number
//     税率8%の税込価格。1円未満は切り捨て
//   例:
//     const food = new Food("米", 99);
//     food.priceWithTax() → 106
//     food.label() → "米：106円"
//
// 復習 問1、問3、06章Q01問6、06章Q03問14

// ここから下に書く
