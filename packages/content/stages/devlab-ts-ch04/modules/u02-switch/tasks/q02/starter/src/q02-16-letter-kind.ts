// 問16 英字を母音と子音に分けて数える
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. letterKind
//   引数: char（string）※ 英小文字1文字
//   戻り値: "母音" | "子音"
//     "a"、"e"、"i"、"o"、"u" → "母音"
//     それ以外 → "子音"
//   条件:
//     - function で宣言する
//     - 引数を switch で2つ以上の case に分ける
//     - 同じ処理になる case は続けて並べる
//     - どの case にも当てはまらない値は default で扱う
//   例: letterKind("e") → "母音"
//
// 2. letters
//   引数: text（string）
//   戻り値: { vowels: number; consonants: number }
//     vowels → 母音の数
//     consonants → 子音の数
//   条件:
//     - 小文字にそろえ、"a"〜"z" の英字だけを数える
//     - 数字・空白・記号などは数えない
//     - 母音と子音の判定には letterKind を使う
//   例: letters(" Bee! 3 ") → { vowels: 2, consonants: 1 }
//   例: letters("!? あ") → { vowels: 0, consonants: 0 }
//
// 復習 問12、問14、問15、01章Q05問9、04章Q01問18

export function letterKind() {}
