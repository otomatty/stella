// 問20 色の名前を確かめ、最近の入力を記憶する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. isColorName
//   引数: value（string）
//   戻り値: value is "red" | "green" | "blue"
//     "red"、"green"、"blue" のどれか → true
//     それ以外 → false
//   条件: any は使わない
//   例: isColorName("red") → true
//   例: isColorName("pink") → false
//
// 2. colorHistory
//   引数: { limit }（{ limit?: number }）※ 記憶する件数。0以上の整数で、省略すると 3
//   引数: onReject（(x: unknown) => void）※ 無効な入力ごとに元の値を受け取る
//   戻り値: (...values: unknown[]) => ("red" | "green" | "blue")[]
//     有効な色を出現順に記憶し、直近 limit 件のコピーを返す関数
//     limit が 0 → 有効な色を記憶せず、毎回 []
//     引数がない → それまでの記録のコピー
//   条件:
//     - 引数の位置で分割代入し、省略時の値もそこに書く
//     - 文字列の前後の空白を除き、小文字にして isColorName で調べる
//     - 文字列でない値も無効とし、元の値で onReject を1回呼ぶ
//     - 色の重複を残し、履歴は作った関数ごとに分ける
//     - any は使わない
//   例:
//     const rejected: unknown[] = [];
//     const read = colorHistory({ limit: 2 }, (x) => {
//       rejected.push(x);
//     });
//     read(" Red ", null, "blue") → ["red", "blue"]
//     read("green") → ["blue", "green"]
//     read() → ["blue", "green"]
//     rejected → [null]
//
// 復習 問11、問17、問19、05章Q01問17、05章Q05問18、05章Q06問5、05章Q08問11

export function isColorName() {}
