// 問19 表の全項目や選んだ項目を文字列にする
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. entriesText
//   引数: record（{ [key: string]: number }）
//   戻り値: string
//     空の表 → ""
//     それ以外 → 各項目を "a=1" の形にして ", " でつないだ文字列
//   条件: キーと値を Object.entries で取り出し、その順を保つ
//   例: entriesText({ a: 1, b: 2 }) → "a=1, b=2"
//   例: entriesText({}) → ""
//
// 2. selectedText
//   引数: record（{ [key: string]: number }）
//   引数: keys（readonly string[]）※ 指定するキー。英字のみ
//   戻り値: string
//     該当する項目がある → 選んだ項目を entriesText で表示した文字列
//     該当する項目がない → "なし"
//   条件:
//     - 表に登録された項目だけを選び、値が0の項目も含める
//     - keys の順に並べ、同じキーは最初の1回だけ使う
//   例: selectedText({ a: 0, b: 3, c: 1 }, ["c", "z", "a", "c"]) → "c=1, a=0"
//   例: selectedText({ a: 1 }, ["b"]) → "なし"
//
// 復習 問9、問12、問14、01章Q05問13、02章Q05問14

export function entriesText() {}
