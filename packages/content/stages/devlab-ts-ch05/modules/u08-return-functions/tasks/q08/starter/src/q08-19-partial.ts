// 問19 一つ目の引数を覚えておく関数を作る
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. partial
//   引数: fn（(a: number, b: number) => number）※ a と b の順に受け取る計算
//   引数: a（number）※ 先に決めておく値
//   戻り値: (b: number) => number
//     b を受け取り、fn に a と b をこの順で渡した結果を返す関数
//   例: partial((a, b) => a - b, 10)(3) → 7
//
// 2. makeFold
//   引数: fn（(total: number, value: number) => number）※ 今の合計と次の値から新しい合計を求める
//   引数: start（number）※ 最初の合計
//   戻り値: (...values: number[]) => number
//     渡した値を順に反映し、更新後の合計を返す関数。引数なしなら今の合計を返す
//   条件:
//     - 各値について partial で今の合計を第1引数に固定し、第2引数にその値を渡す
//     - 作った関数ごとに合計を分け、次に呼んだときは前回の合計から始める
//   例:
//     const a = makeFold((x, y) => x - y, 10);
//     const b = makeFold((x, y) => x * y, 2);
//     a(2, 3) → 5
//     b(2, 4) → 16
//     a() → 5
//     a(-1) → 6
//     b() → 16
//
// 復習 問7、問9、問15、05章Q05問1、05章Q07問10

export function partial() {}
