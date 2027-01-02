// 問13 二乗の計算結果を覚える
// 次の関数を書く。戻り値に型注釈を付け、各プロパティの関数の型を書く。
//
// makeSquareCache
//   引数: なし
//   戻り値: { square: (n: number) => number; computed: () => number }
//     square → n × n を返す関数。同じ n は覚えておいた結果を返す
//     computed → 実際に計算した回数を返す関数。まだ計算していなければ 0
//   条件:
//     - 計算結果と回数は外側の関数の変数に置き、作ったものごとに分ける
//     - n が 0 でも結果を覚える。負の数も二乗する
//   例:
//     const a = makeSquareCache();
//     const b = makeSquareCache();
//     [a.square(0), a.square(0), a.square(-3)] → [0, 0, 9]
//     [a.computed(), b.computed()] → [2, 0]
//
// 復習 問2、問4、問12、05章Q07問12

export function makeSquareCache() {}
