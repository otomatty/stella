// 問16 英小文字1文字が a、e、i、o、u なら "母音"、それ以外は "子音"
//     例: letterKind("e") → "母音"
// 引数と戻り値に型注釈を付けます。
// switch 文で分けます。
// 同じ処理になる case は続けて並べます。
// どの case にも当てはまらない値は default で扱います。
//
// 追加する関数も同じファイルから export します。
// letters(text: string): { vowels: number; consonants: number }
// 英字だけを小文字にそろえて letterKind で母音と子音を数えます。数字・空白や記号はどちらにも含めません。
// 英字の範囲は a〜z です。
// 例 letters(" Bee! 3 ") → {vowels:2,consonants:1}
// letterKind は function で宣言し、引数を switch で2つ以上の case に分けてください。
//
// 復習 問12、問14、問15、01章Q05問9、04章Q01問18

export function letterKind() {}
