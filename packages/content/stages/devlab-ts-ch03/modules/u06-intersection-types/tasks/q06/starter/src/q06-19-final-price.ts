// 問19 値引き後の単価と個数から合計金額を求める
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
// Priced 型は定義済み。
//
// 1. 型 Discounted
//   価格と値引き額を持つ商品
//   条件: type で Priced & { discount: number } に名前を付ける
//
// 2. finalPrice
//   引数: x（Discounted）
//   戻り値: number
//     price から discount を引いた額。下限は0円
//   例: finalPrice({ price: 100, discount: 200 }) → 0
//
// 3. discountTotal
//   引数: items（readonly (Discounted & { count: number })[]） ※ count は個数
//   戻り値: { ok: true; value: number } | { ok: false; error: string }
//     count が正の整数でない行がある → ok は false。error は "2行目" の形
//     それ以外 → ok は true。value は合計額（空の配列なら0）
//   条件:
//     - 行番号は1始まり。無効な行が複数なら最初の行だけを報告する
//     - 各行の金額は finalPrice で求めた単価に count を掛ける
//   例:
//     items: [{ price: 20, discount: 2, count: 3 }, { price: 10, discount: 30, count: 2 }]
//     結果: { ok: true, value: 54 }
//   例: discountTotal([{ price: 3, discount: 1, count: 0 }]) → { ok: false, error: "1行目" }
//
// 復習 問11、問12、問14、03章Q04問16、03章Q05問15

export type Priced = { price: number };

// ここから下に書く
