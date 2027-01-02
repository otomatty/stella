// 問5 指定した数から数え上げる関数を作る
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// makeCounterFrom
//   引数: start（number）※ 最初に返す数
//   戻り値: () => number
//     初回は start、次からは前回より 1 大きい数を返す関数
//   条件: 外側の関数の変数を読み書きし、作った関数ごとに値を分ける
//   例:
//     const a = makeCounterFrom(-1);
//     const b = makeCounterFrom(0);
//     [a(), a(), b(), a()] → [-1, 0, 0, 1]
//
// 復習 問1、問4、05章Q02問5

export function makeCounterFrom() {}
