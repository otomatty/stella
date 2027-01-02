// 問15 名前を比べ、名前と年齢が一致する会員を見分ける
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isSameName
//   引数: a（{ name: string }）※ 1人目
//   引数: b（{ name: string }）※ 2人目
//   戻り値: boolean
//     name が同じ → true
//     name が違う → false
//   条件: 名前は空白も大文字・小文字もそのまま比べる
//   補足: 型に type で名前を付けてもよい
//   例: isSameName({ name: "山田" }, { name: "山田" }) → true
//   例: isSameName({ name: "山田" }, { name: "佐藤" }) → false
//
// 2. sameMember
//   引数: a（{ name: string; age: number }）※ 1人目の会員
//   引数: b（{ name: string; age: number }）※ 2人目の会員
//   戻り値: boolean
//     整えた名前が空でなく、名前と年齢が両方同じ → true
//     それ以外 → false（両方の名前が空でも false）
//   条件:
//     - 名前の前後の空白を除き、英字の大文字と小文字を区別せずに比べる
//     - 整えた名前を isSameName で比べる
//   例: sameMember({ name: " Ada ", age: 20 }, { name: "ada", age: 20 }) → true
//   例: sameMember({ name: " ", age: 20 }, { name: "", age: 20 }) → false
//
// 復習 問1、問6、問13、01章Q05問9、01章Q06問12

export function isSameName() {}
