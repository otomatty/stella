// 問19 複数の割引を順に当てはめ、会計の合計と値引額を出す
// インターフェースを1つ、クラスを2つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. インターフェース Discount
//   メソッド: apply(price: number): number
//
// 2. クラス PercentOff implements Discount
//   コンストラクタの引数: rate（number）※ 何パーセント引くか
//
// メソッド apply
//   引数: price（number）
//   戻り値: number
//     rate パーセント引いた価格。1円未満は切り捨て
//   例: new PercentOff(10).apply(101) → 90
//
// 3. クラス AmountOff implements Discount
//   コンストラクタの引数: amount（number）※ 何円引くか
//
// メソッド apply
//   引数: price（number）
//   戻り値: number
//     amount 円引いた価格。0より小さくなるときは 0
//   例: new AmountOff(100).apply(50) → 0
//
// 4. applyDiscounts
//   引数: price（number）
//   引数: discounts（readonly Discount[]）
//   戻り値: number
//     discounts を前から順に当てはめた価格
//   例: applyDiscounts(1000, [new PercentOff(10), new AmountOff(100)]) → 800
//
// 5. receipt
//   引数: prices（readonly number[]）※ 品物ごとの価格
//   引数: ...discounts（Discount[]）※ 個数は自由
//   戻り値: { total: number; saved: number; lines: number[] }
//     total → 割引後の価格の合計
//     saved → 値引額の合計
//     lines → 品物ごとの割引後の価格。prices の順
//   条件: 品物ごとに applyDiscounts を使う
//   例:
//     receipt([101, 9], new AmountOff(10), new PercentOff(10))
//       → { total: 81, saved: 29, lines: [81, 0] }
//
// 復習 問2、問5、問14、05章Q05問18、06章Q01問17、06章Q02問15

// ここから下に書く
