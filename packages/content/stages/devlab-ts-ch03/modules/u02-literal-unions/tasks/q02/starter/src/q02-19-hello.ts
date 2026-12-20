// 問19 型 Lang（"ja" か "en"）を定義して export し、hello(lang: Lang) を書く。
// ja は "こんにちは"、en は "Hello"。戻り値は "こんにちは" | "Hello"
//     例: hello("en") → "Hello"
// 引数と戻り値に型注釈を付ける。
// type と | を使い、リテラル型のユニオンを定義する。
//
// 追加する関数も同じファイルから export します。
// welcomeUsers(users: readonly { name: string; lang?: Lang }[], fallback: Lang): string[]
// 名前の前後の空白を取り、空欄を省きます。言語を省略したら fallback です。
// hello の後に日本語なら「、名前さん」、英語なら「, 名前」を続けます。
// 例 welcomeUsers([{name:" 海 "},{name:" Ann ",lang:"en"},{name:" "}],"ja") → ["こんにちは、海さん",
//   "Hello, Ann"]
//
// 復習 問2、問12、問13、01章Q05問9、02章Q02問1、03章Q01問12
// ここに型 Lang と関数 hello を書く
