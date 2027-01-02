// 問17 商品を選択肢にし、表示名に在庫の状態を付ける
// 関数を2つ書く。どちらも export する。
// Item 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. toOption
//   引数: item（Item）
//   戻り値: { value: number; label: string }
//     value → item の id
//     label → item の name
//   条件:
//     - function で宣言する
//     - 分割代入で id を value、name を label として取り出す
//   例: toOption({ id: 1, name: "りんご", price: 150, stock: 12 }) → { value: 1, label: "りんご" }
//   （図は Web の問題ページにあります）
//
// 2. purchaseOption
//   引数: item（Item）
//   引数: options（{ label?: string }）※ label は表示名
//   戻り値: { value: number; label: string; disabled: boolean }
//     value → toOption の結果の value
//     label → 表示名の末尾に在庫の状態を付けた文字列
//     disabled → 在庫が0なら true、それ以外は false
//   条件:
//     - toOption の結果をもとに選択肢を作る
//     - label を省略したときは商品の名前を使う
//     - label に空の文字列を指定したときはそのまま使う
//     - 在庫が0なら末尾に "（売切）" を付ける
//     - それ以外は末尾に "（残り2）" の形で在庫数を付ける
//   例:
//     item: { id: 4, name: "梨", price: 20, stock: 0 }
//     options: {}
//     結果: { value: 4, label: "梨（売切）", disabled: true }
//   例:
//     item: { id: 1, name: "紙", price: 1, stock: 1 }
//     options: { label: "" }
//     結果: { value: 1, label: "（残り1）", disabled: false }
//
// 復習 問1、問14、問16、02章Q01問7、02章Q02問16

export type Item = { id: number; name: string; price: number; stock: number };

export function toOption() {}
