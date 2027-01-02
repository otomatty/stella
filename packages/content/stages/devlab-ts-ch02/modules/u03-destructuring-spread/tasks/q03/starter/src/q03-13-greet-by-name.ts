// 問13 本名や別名を使ってあいさつする
// 関数を2つ書く。どちらも export する。
// User 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. greetByName
//   引数: { name }（User）
//   戻り値: string
//     name を使った "こんにちは、山田さん" の形
//   条件:
//     - function で宣言する
//     - 引数の位置で { name } に分割代入する
//   例: greetByName({ id: 1, name: "山田", age: 30, email: "y@example.com" }) → "こんにちは、山田さん"
//
// 2. greetAs
//   引数: user（User）
//   引数: options（{ alias?: string }）※ alias は別名
//   戻り値: string
//     alias の前後の空白を除いて文字が残る → 別名であいさつ
//     alias が省略されているか、空白を除くと空になる → 元の名前であいさつ
//   条件:
//     - 元の利用者を変えず、使う名前を入れた新しい利用者を作る
//     - あいさつは greetByName で作る
//   例: greetAs({ id: 1, name: "空", age: 20, email: "a" }, { alias: " 海 " }) → "こんにちは、海さん"
//   例: greetAs({ id: 1, name: "空", age: 20, email: "a" }, { alias: "  " }) → "こんにちは、空さん"
//
// 復習 問6、問8、問10、01章Q05問9、02章Q02問19

export type User = { id: number; name: string; age: number; email: string };

export function greetByName() {}
