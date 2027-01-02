// 問16 配列の末尾に数値を足す
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. pushAll
//   引数: target（number[]）※ 書き足す配列
//   引数: ...values（number[]）※ 足す数値。個数は自由
//   戻り値: number
//     足した後の target の長さ。足す数値がなければ元の長さ
//   条件: 渡された数値を順に target の末尾に足す
//   例:
//     const target = [0];
//     pushAll(target, 1, 2) → 3
//     target → [0, 1, 2]
//
// 2. appendRange
//   引数: target（number[]）※ 書き足す配列
//   引数: bounds（[number, number]）※ 範囲の左端と右端
//   引数: ...values（number[]）※ 候補の数値。個数は自由
//   戻り値: number
//     左端が右端を超える → Error を投げる（メッセージは自由）
//     それ以外 → 足した後の target の長さ。該当する値がなければ元の長さ
//   条件: 両端を含む範囲の値だけを、順番と重複を保って pushAll で足す
//   例:
//     const target = [7];
//     appendRange(target, [0, 2], -1, 2, 1, 2) → 4
//     target → [7, 2, 1, 2]
//
// 復習 問2、問7、問11、05章Q02問17、05章Q03問19

export function pushAll() {}
