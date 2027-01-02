// 問15 分と秒を読み取り合計秒数に直す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// parseDuration
//   引数: minutes（string）※ 分を表す文字列
//   引数: seconds（number）※ 秒。整数
//   戻り値: number
//     分が読めないか、負の分を読んだ → Error を投げる
//     秒が0〜59の範囲外 → Error を投げる
//     それ以外 → 分と秒を合わせた合計秒数
//   条件:
//     - 分は文字列の先頭から10進数の整数として読む
//     - Error のメッセージは自由
//   例: parseDuration("3分", 5) → 185
//   例: parseDuration("2", 60) → Error を投げる
//
// 復習 問5、問11、01章Q01問3、01章Q02問17

export function parseDuration() {}
