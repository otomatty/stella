// 問1 名前と年齢を1つの文字列にする
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Named 型と Aged 型は定義済み。
//
// introduce
//   引数: person（Named & Aged）
//   戻り値: string
//     名前の後ろに全角のかっこで年齢を付けた文字列。0歳も表示する
//   条件:
//     - function で宣言する
//     - 引数の型に Named & Aged と書く
//     - person は変更しない
//   例: introduce({ name: "山田", age: 30 }) → "山田（30）"

export type Named = { name: string };

export type Aged = { age: number };

export function introduce() {}
