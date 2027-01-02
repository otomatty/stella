// 問16 上限より長い名前を元の位置と一緒に取り出す
// 関数を2つ書く。どちらも export する。
// Robot 型と Product 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. hasLongName
//   引数: x（{ name: string }）
//   引数: max（number）※ 文字数の上限
//   戻り値: boolean
//     name が max 文字より長い → true
//     それ以外 → false（max 文字ちょうども含む）
//   条件: Robot と Product のどちらも受け取る
//   例: hasLongName({ name: "R2" }, 3) → false
//   例: hasLongName({ name: "ゴールデンデリシャス" }, 3) → true
//
// 2. longNames
//   引数: rows（readonly { name: string }[]）
//   引数: max（number）※ 文字数の上限
//   戻り値: [number, string][]
//     [元の位置（0から数える）, 整えた名前] の配列
//     上限を超えた名前だけを入力順に並べる。なければ []
//   条件:
//     - name さえあれば、追加の項目が異なる要素が混ざってもよい
//     - 名前の前後の空白を除いてから、hasLongName で調べる
//   例:
//     rows: [{ name: " A " }, { name: " Bee " }, { name: "Cat" }]
//     max: 2
//     結果: [[1, "Bee"], [2, "Cat"]]
//   例: longNames([{ name: "ab" }], 2) → []
//   （図は Web の問題ページにあります）
//
// 復習 問2、問12、問13、02章Q04問8、02章Q06問20

export type Robot = { name: string; version: number };

export type Product = { name: string; price: number; stock: number };

export function hasLongName() {}
