// 問12 「yes」の回答と、読み取れない回答を数える
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Answer
//   "yes"、"no"、"maybe" のどれか
//   条件: type と | でリテラル型のユニオンを定義する
//
// 2. parseAnswer
//   引数: text（string）
//   戻り値: Answer | undefined
//     小文字にした text が Answer のどれか → その値
//     それ以外 → undefined
//   例: parseAnswer("YES") → "yes"
//
// 3. responseCounts
//   引数: texts（readonly string[]）
//   戻り値: { yes: number; invalid: number }
//     yes → "yes" と読めた件数
//     invalid → 読めなかった件数（空文字も含む）
//   条件:
//     - 各回答の前後の空白を除いて parseAnswer に渡す
//     - "no" と "maybe" はどちらにも数えない
//     - texts が空なら両方とも 0
//   例: responseCounts([" Yes ", "NO", "maybe", "?", ""]) → { yes: 1, invalid: 2 }
//
// 復習 問2、問6、問10、02章Q04問7、03章Q01問12

// ここから下に書く
