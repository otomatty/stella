// 問19 フィボナッチ数列の値を求め、偶数だけを足す
// 関数を2つ書く。1つ目は雛形を完成させる。
// 2つ目は function で宣言して追加する。引数と戻り値に型注釈を付けて export する。
//
// 1. fibonacci
//   引数: n（number）※ 何番目かを表す0以上の整数
//   戻り値: number
//     0番目 → 0
//     1番目 → 1
//     2番目以降 → 直前の2つの値の合計
//   条件: 前の2つの値を let の変数に入れ、くり返しで更新する
//   例: fibonacci(10) → 55
//   例: fibonacci(0) → 0
//
// 2. evenFibSum
//   引数: n（number）※ 最後に見る位置。0〜20の整数
//   戻り値: number
//     0番目から n 番目までに出てくる偶数の合計（n 番目も調べる）
//   条件:
//     - それぞれの値を fibonacci で求める
//     - 合計を let の変数に入れて足していく
//   例: evenFibSum(6) → 10
//   例: evenFibSum(3) → 2
//
// 復習 問5、問12、問17

export function fibonacci(n: number): number {
  // ここに書く
}
