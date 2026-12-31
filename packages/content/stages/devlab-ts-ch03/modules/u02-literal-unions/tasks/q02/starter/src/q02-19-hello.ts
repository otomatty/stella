// 問19 利用者の言語に合わせて名前入りのあいさつを作る
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Lang
//   "ja" か "en" のどちらか
//   条件: type と | でリテラル型のユニオンを定義する
//
// 2. hello
//   引数: lang（Lang）
//   戻り値: "こんにちは" | "Hello"
//     lang が "ja" → "こんにちは"
//     lang が "en" → "Hello"
//   例: hello("en") → "Hello"
//
// 3. welcomeUsers
//   引数: users（readonly { name: string; lang?: Lang }[]）
//   引数: fallback（Lang）※ lang を省略した人に使う言語
//   戻り値: string[]
//     各利用者のあいさつを入力順に並べた配列。対象がいなければ []
//     言語が "ja" → hello の結果に「、名前さん」を続ける
//     言語が "en" → hello の結果に「, 名前」を続ける
//   条件: 名前の前後の空白を除き、空になった名前の人は省く
//   例:
//     users: [{ name: " 海 " }, { name: " Ann ", lang: "en" }, { name: " " }]
//     fallback: "ja"
//     結果: ["こんにちは、海さん", "Hello, Ann"]
//
// 復習 問2、問12、問13、01章Q05問9、02章Q02問1、03章Q01問12

// ここから下に書く
