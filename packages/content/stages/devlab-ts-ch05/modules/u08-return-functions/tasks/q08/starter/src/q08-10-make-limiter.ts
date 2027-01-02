// 問10 呼び出せる回数に上限を付ける
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. makeLimiter
//   引数: max（number）※ true を返す回数の上限
//   戻り値: () => boolean
//     max 回目までは true、その後は false を返す関数
//   条件: 呼んだ回数を外側の関数の変数で覚え、作った関数ごとに分ける
//   例:
//     const allow = makeLimiter(2);
//     [allow(), allow(), allow()] → [true, true, false]
//
// 2. limitedId
//   引数: prefix（string）※ ID の先頭に付ける文字列
//   引数: max（number）※ 発行する数の上限。0以上の整数
//   戻り値: () => string | undefined
//     呼び出した回数に応じて次を返す関数
//     max 回目まで → "A-1"、"A-2" のように prefix と1からの連番をつないだ文字列
//     max 回を超えた（max が 0 なら最初から） → undefined
//   条件: 上限の判定に makeLimiter を使い、作った関数ごとに回数と連番を分ける
//   例:
//     const a = limitedId("A", 2);
//     const b = limitedId("B", 1);
//     [a(), b(), a(), b(), a()] → ["A-1", "B-1", "A-2", undefined, undefined]
//
// 復習 問8、問9、05章Q04問7、05章Q07問19

export function makeLimiter() {}
