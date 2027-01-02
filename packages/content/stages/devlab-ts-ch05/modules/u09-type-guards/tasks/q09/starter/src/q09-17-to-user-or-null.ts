// 問17 利用者を見分け、指定の年齢以上の人の名前を集める
// 関数を2つ書く。どちらも export し、必須の引数と戻り値に型注釈を付ける。
// User 型は定義済み。
//
// 1. toUserOrNull
//   引数: value（unknown）
//   戻り値: User | null
//     null でないオブジェクトで、name が文字列、age が数値 → value をそのまま返す
//     それ以外 → null
//   条件: 自分で型ガード関数を書いて使う。戻り値の型は value is User の形
//   例: toUserOrNull("x") → null
//
// 2. validUserNames
//   引数: values（readonly unknown[]）
//   引数: min（number）※ 年齢の下限。省略すると 18
//   戻り値: string[]
//     年齢が min 以上の人の名前を入力順に並べた配列。該当する人がいなければ []
//   条件:
//     - toUserOrNull で利用者を見分け、名前の重複は残す
//     - 省略時の値は min = 18 のように引数に書き、型注釈は付けない
//     - min に渡された 0 もそのまま使う
//   例:
//     validUserNames([
//       null,
//       { name: "A", age: 18 },
//       { name: "A", age: 50 },
//       { name: "B", age: "30" },
//     ]) → ["A", "A"]
//
// 復習 問7、問11、問13、05章Q02問1、05章Q04問7、05章Q07問2

export type User = { name: string; age: number };

export function toUserOrNull() {}
