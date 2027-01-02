// 問14 最後の単語から頭文字を取り出す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. lastWord
//   引数: text（string）
//   戻り値: string
//     半角スペースがある → 最後の半角スペースより後ろの文字列
//     半角スペースがない → text をそのまま
//   条件: 関数式を const に代入する
//   例: lastWord("hello big world") → "world"
//
// 2. lastInitial
//   引数: text（string | null）
//   戻り値: string
//     text が null か、前後の空白を除くと空 → "?"
//     それ以外 → 最後の単語の先頭1文字を大文字にした値
//   条件:
//     - 関数式を const に代入する
//     - 前後の空白を除いた文字列から lastWord で単語を取り出す
//   例: lastInitial(" Ada  lin ") → "L"
//   例: lastInitial(null) → "?"
//
// 復習 問3、問5、問10、01章Q05問9、03章Q03問11

export const lastWord = function () {};
