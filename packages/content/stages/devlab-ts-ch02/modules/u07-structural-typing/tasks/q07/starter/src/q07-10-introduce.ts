// 問10 名前と年齢を表示し、成人かどうかを付け足す
// 関数を2つ書く。どちらも export する。
// Cat 型と Dog 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. introduce
//   引数: x（{ name: string; age: number }）
//   戻り値: string
//     "ミケ（3歳）" の形。年齢は全角の括弧で囲む
//   条件: 名前と年齢さえあれば、Cat や Dog のようにほかの項目があっても受け取る
//   例: introduce({ name: "ミケ", age: 3 }) → "ミケ（3歳）"
//   例: introduce({ name: "芽", age: 0 }) → "芽（0歳）"
//
// 2. adultLabel
//   引数: x（{ name: string; age: number }）
//   戻り値: string
//     18歳以上 → introduce の結果に "・成人" を付けた文字列
//     18歳未満 → introduce の結果に "・未成年" を付けた文字列
//   条件: 動物の種類などの項目があっても、名前と年齢だけを使う
//   例: adultLabel({ name: "山", age: 18 }) → "山（18歳）・成人"
//   例: adultLabel({ name: "海", age: 17 }) → "海（17歳）・未成年"
//
// 復習 問3、問4、02章Q01問6、02章Q03問6

export type Cat = { name: string; age: number; meow: string };

export type Dog = { name: string; age: number; breed: string };

export function introduce() {}
