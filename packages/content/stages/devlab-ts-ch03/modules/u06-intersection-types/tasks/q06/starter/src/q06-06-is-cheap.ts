// 問6 商品の価格が予算に収まるか調べる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Named 型と Priced 型は定義済み。
//
// isCheap
//   引数: item（Named & Priced）
//   引数: limit（number） ※ 予算の上限
//   戻り値: boolean
//     price が limit 以下 → true
//     それ以外 → false
//   条件:
//     - function で宣言する
//     - item の型に Named & Priced と書く
//   例: isCheap({ name: "茶", price: 20 }, 20) → true
//
// 復習 問1、問5、03章Q01問14

export type Named = { name: string };

export type Priced = { price: number };

export function isCheap() {}
