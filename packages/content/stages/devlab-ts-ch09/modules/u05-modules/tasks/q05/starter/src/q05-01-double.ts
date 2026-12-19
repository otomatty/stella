// 問1 下の関数 double を、名前付き export にする（function の前に export を付ける）
//
// 入力: なし（このファイルの関数 double を export する問題）
// 出力: ほかのファイルから import { double } で使える関数 double（n を 2 倍にして返す）。関数の中身は変えない
// 例:
//   double(4) → 8
// 条件:
//   - 名前付き export にする（関数の定義の前に export を付ける）
//   - 関数の中身は変えない

function double(n: number): number {
  return n * 2;
}
