// 問4 一つずつ数え上げる関数を作る
// 次の関数を書く。戻り値に型注釈を付ける。
//
// makeCounter
//   引数: なし
//   戻り値: () => number
//     初回は 1、次からは前回より 1 大きい数を返す関数
//   条件: 外側の関数の変数を読み書きし、作った関数ごとに値を分ける
//   例:
//     const a = makeCounter();
//     const b = makeCounter();
//     [a(), a(), b(), a(), b()] → [1, 2, 1, 3, 2]
//
// 復習 問1、問2、05章Q02問6

export function makeCounter() {}
