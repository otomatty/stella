// 問10 猫を見分け、猫の鳴き声を集める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Pet 型は定義済み（kind で犬と猫を見分ける）。
//
// 1. isCat
//   引数: pet（Pet）
//   戻り値: pet is { kind: "cat"; meow: string }
//     kind が "cat" → true
//     kind が "dog" → false
//   例: isCat({ kind: "cat", meow: "ニャー" }) → true
//
// 2. catVoices
//   引数: pets（readonly Pet[]）
//   戻り値: string[]
//     猫の meow を入力順に並べた配列。猫がいなければ []
//   条件: isCat で猫を絞り込む
//   例: catVoices([{ kind: "dog", bark: "a" }, { kind: "cat", meow: "b" }]) → ["b"]
//   例: catVoices([]) → []
//
// 復習 問4、問9、05章Q01問17、05章Q07問2

export type Pet = { kind: "dog"; bark: string } | { kind: "cat"; meow: string };

export function isCat() {}
