// 問10 名前の頭文字を取り出してつなぐ
// 関数を2つ書く。どちらも function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. initial
//   引数: name（string）※ 名前。漢字でもアルファベットでもよい
//   戻り値: string
//     name が空の文字列 → ""
//     name が1文字以上 → 最初の1文字
//   例: initial("Taro") → "T"
//   例: initial("") → ""
//
// 2. initials
//   引数: last（string）※ 姓
//   引数: first（string）※ 名
//   戻り値: string
//     姓か名が空の文字列 → ""
//     どちらも空でない → 姓と名の頭文字を半角の "." でつないだ文字列
//   条件: 頭文字は initial で取り出し、姓、名の順につなぐ
//   例: initials("山田", "太郎") → "山.太"
//   例: initials("S", "") → ""
//
// 復習 問2、問6、01章Q01問3

export function initial() {}
