// 問7 受け取った数を足し続ける関数を作る
// 次の関数を書く。戻り値に型注釈を付ける。
//
// makeAccumulator
//   引数: なし
//   戻り値: (n: number) => number
//     合計に n を足し、足した後の合計を返す関数
//   条件:
//     - 合計は 0 から始める。負の数や 0 もそのまま足す
//     - 外側の関数の変数を読み書きし、作った関数ごとに合計を分ける
//   例:
//     const a = makeAccumulator();
//     const b = makeAccumulator();
//     [a(-1), a(0), b(8), a(9)] → [-1, -1, 8, 8]
//
// 復習 問4、問5、05章Q05問1

export function makeAccumulator() {}
