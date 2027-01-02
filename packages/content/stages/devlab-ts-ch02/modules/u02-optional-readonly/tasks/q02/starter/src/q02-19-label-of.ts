// 問19 項目の表示名を取り出し、指定があれば更新する
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. labelOf
//   引数: item（{ id: number; label?: string }）
//   戻り値: string
//     label が文字列（空の文字列も含む） → そのまま返す
//     label が undefined → "#" と id をつないだ "#7" の形
//   補足: ?? が使える
//   例: labelOf({ id: 7 }) → "#7"
//   例: labelOf({ id: 7, label: "" }) → ""
//
// 2. renameItem
//   引数: item（{ readonly id: number; label?: string }）
//   引数: change（{ label?: string }）※ 新しい表示名の指定
//   戻り値: { readonly id: number; label?: string }
//     id → 元の id
//     label → 指定があれば前後の空白を除いた値、なければ元の値
//   条件:
//     - 指定がなく元の label が undefined なら、label を省く
//     - 指定した値が空になった場合も label を省く
//     - 元の項目を変えず、指定がなくても新しい項目を返す
//   例: renameItem({ id: 1, label: "旧" }, { label: " 新 " }) → { id: 1, label: "新" }
//   例: renameItem({ id: 1, label: "旧" }, { label: " " }) → { id: 1 }
//
// 復習 問3、問16、問18、01章Q05問9、02章Q01問5

export function labelOf() {}
