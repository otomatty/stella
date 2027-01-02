// 問題
// 来訪者の名前を整えてあいさつする関数を4つ、function で書く。すべて export し、引数と戻り値に型注釈を付ける。
// 省略できる引数には ? を付ける。省略すると値は undefined になる。
//
// 1. greet
//   引数: name（string）
//   引数: title?（string）※ 敬称。省略すると "さん"
//   戻り値: string
//     名前と敬称の後にあいさつを続けた "山田部長、こんにちは" の形
//   条件: 空文字の title はそのまま使う
//   例: greet("山田") → "山田さん、こんにちは"
//
// 2. formatName
//   引数: last（string）※ 姓
//   引数: first?（string）※ 名
//   引数: middle?（string）※ ミドルネーム
//   戻り値: string
//     last、middle、first の順で、渡された部分を半角スペースでつないだ文字列
//   条件:
//     - middle を渡すときも first は省略できる
//     - 空文字は名前の一部として残す
//   例: formatName("Kennedy", "John", "F") → "Kennedy F John"
//   例: formatName("山田") → "山田"
//
// 3. createTag
//   引数: name（string）
//   引数: color?（string）※ 色。省略すると "gray"
//   戻り値: { name: string; color: string }
//     name → 渡された名前
//     color → 色。空文字もそのまま使う
//   例: createTag("メモ") → { name: "メモ", color: "gray" }
//
// 4. visitorLine
//   引数: last（string）※ 姓
//   引数: first?（string）※ 名
//   引数: middle?（string）※ ミドルネーム
//   引数: title?（string）※ 敬称。省略すると "さん"
//   引数: color?（string）※ 色。省略すると "gray"
//   戻り値: string
//     あいさつの後ろに半角スペースと角かっこで囲んだ色を添えた文字列
//   条件:
//     - formatName で作った名前を greet と createTag の両方に渡す
//     - 空文字は省略として扱わない
//   例: visitorLine("山田") → "山田さん、こんにちは [gray]"
//   例: visitorLine("A", undefined, "B", "", "") → "A B、こんにちは []"
//
// 復習 問10、問12、問16、05章Q01問17、05章Q02問14

export function greet() {}

export function formatName() {}

export function createTag() {}
