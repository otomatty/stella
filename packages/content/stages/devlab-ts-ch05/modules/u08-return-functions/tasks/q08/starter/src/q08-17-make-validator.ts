// 問17 数が範囲の内側か外側かを調べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. makeValidator
//   引数: min（number）※ 範囲の下端
//   引数: max（number）※ 範囲の上端
//   戻り値: (n: number) => boolean
//     min 以上 max 以下の n には true、それ以外には false を返す関数
//   例: makeValidator(1, 10)(11) → false
//
// 2. rangeStats
//   引数: min（number）※ 範囲の下端
//   引数: max（number）※ 範囲の上端
//   戻り値: (n: number) => { inside: number; outside: number }
//     n を数に加えた後の件数を、新しいオブジェクトで返す関数
//     inside → 今回までに渡された範囲内の数の件数。両端も含む
//     outside → 今回までに渡された範囲外の数の件数
//   条件:
//     - 判定には makeValidator を使う
//     - 作った関数ごとに件数を 0 から数える
//     - 以前に返したオブジェクトは変更しない
//   例:
//     const a = rangeStats(1, 3);
//     const b = rangeStats(-1, 0);
//     const first = a(1);
//     a(3) → { inside: 2, outside: 0 }
//     a(0) → { inside: 2, outside: 1 }
//     b(1) → { inside: 0, outside: 1 }
//     first → { inside: 1, outside: 0 }
//
// 復習 問10、問13、問16、05章Q02問13、05章Q03問19、05章Q04問7

export function makeValidator() {}
