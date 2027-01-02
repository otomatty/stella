// 問9 税込価格を計算する
// 次の関数を function で書く。必須の引数と戻り値に型注釈を付ける。
//
// withTax
//   引数: price（number）※ 税抜価格
//   引数: rate（number）※ 税率。省略すると 0.1
//   戻り値: number
//     price に (1 + rate) を掛け、1円未満を切り捨てた値
//   条件:
//     - 省略時の値は rate = 0.1 のように引数に書き、型注釈は付けない
//     - rate に 0 を渡したら税を足さない
//   例: withTax(1000) → 1100
//   例: withTax(185, 0.1) → 203
//
// 復習 問4、問7、01章Q01問1

export function withTax() {}
