// 問11 商品をコピーし、別の商品として複製する
// 関数を2つ書く。どちらも export する。
// Item 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. copyItem
//   引数: item（Item）
//   戻り値: Item
//     item とすべての値が同じ商品
//   条件:
//     - function で宣言する
//     - スプレッド構文で新しいオブジェクトを作る
//     - 元のオブジェクトを変えない
//   例:
//     item: { id: 1, name: "りんご", price: 150, stock: 12 }
//     結果: { id: 1, name: "りんご", price: 150, stock: 12 }
//
// 2. duplicateItem
//   引数: item（Item）
//   引数: id（number）※ 複製した商品の番号
//   戻り値: Item
//     id → 引数の id（0でもそのまま使う）
//     name → 元の名前の末尾に "（複製）" を付けた名前
//     price → 元の価格
//     stock → 0
//   条件: copyItem を使い、元の商品を変えずに複製する
//   例:
//     item: { id: 1, name: "米", price: 200, stock: 4 }
//     id: 5
//     結果: { id: 5, name: "米（複製）", price: 200, stock: 0 }
//   例:
//     item: { id: 3, name: "布", price: 0, stock: 2 }
//     id: 0
//     結果: { id: 0, name: "布（複製）", price: 0, stock: 0 }
//
// 復習 問2、問4、問5、02章Q02問8

export type Item = { id: number; name: string; price: number; stock: number };

export function copyItem() {}
