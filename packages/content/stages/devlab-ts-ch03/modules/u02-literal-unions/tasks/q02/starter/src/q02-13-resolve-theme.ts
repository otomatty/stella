// 問13 表示テーマを決めて日本語で表示する
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Theme
//   "light"、"dark"、"system" のどれか
//   条件: type と | でリテラル型のユニオンを定義する
//
// 2. resolveTheme
//   引数: theme（Theme）
//   引数: osDark（boolean）※ OS がダーク表示なら true
//   戻り値: "light" | "dark"
//     theme が "light" か "dark" → そのまま
//     theme が "system" で osDark が true → "dark"
//     theme が "system" で osDark が false → "light"
//   例: resolveTheme("system", true) → "dark"
//   例: resolveTheme("light", true) → "light"
//
// 3. themeText
//   引数: text（string）
//   引数: osDark（boolean）※ OS がダーク表示なら true
//   戻り値: "ライト" | "ダーク" | "設定エラー"
//     整えた text が Theme のどの値にも当てはまらない → "設定エラー"
//     resolveTheme の結果が "light" → "ライト"
//     resolveTheme の結果が "dark" → "ダーク"
//   条件: 前後の空白を除き、小文字にしてから判定する
//   例: themeText(" System ", true) → "ダーク"
//   例: themeText("dark", false) → "ダーク"
//
// 復習 問2、問10、問12、01章Q07問14、03章Q01問17

// ここから下に書く
