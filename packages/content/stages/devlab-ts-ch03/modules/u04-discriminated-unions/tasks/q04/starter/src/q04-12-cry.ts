// 問12 犬と猫の鳴き声を表示し、指定された種類の分を並べる
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Animal
//   kind が "dog" → name（string）
//   kind が "cat" → name（string）
//   条件: type と | で、kind で見分けられるユニオン型を書く
//
// 2. cry
//   引数: animal（Animal）
//   戻り値: string
//     kind が "dog" → "ポチ: ワン" の形
//     kind が "cat" → "ミケ: ニャー" の形
//   条件: name と鳴き声を ": " でつなぐ
//   例: cry({ kind: "dog", name: "ポチ" }) → "ポチ: ワン"
//
// 3. rollCall
//   引数: animals（readonly Animal[]）
//   引数: kind（"dog" | "cat"） ※ 選ぶ動物の種類
//   戻り値: string[]
//     指定した種類の動物の cry の結果を入力順に並べた配列
//     該当する動物がいなければ []
//   例:
//     animals: [{ kind: "dog", name: "茶" }, { kind: "cat", name: "白" }, { kind: "dog", name: "黒" }]
//     kind: "dog"
//     結果: ["茶: ワン", "黒: ワン"]
//
// 復習 問2、問6、問9、02章Q05問6、03章Q02問4

// ここから下に書く
